
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

const Message = require('../models/Message');
const User = require('../models/User');

// Read cookies from the Socket.IO handshake
const getCookies = (cookieHeader) => {
    return Object.fromEntries(
        cookieHeader.split(';').map((item) => {
            const [key, ...value] = item.trim().split('=');
            return [
                key,
                decodeURIComponent(value.join('='))
            ];
        })
    );
};

const initializeChatSocket = (io) => {

    // Socket authentication middleware
    io.use((socket, next) => {
        try {

            const cookieHeader = socket.request.headers.cookie || "";

            console.log("Cookie received:", !!cookieHeader);

            const cookies = getCookies(cookieHeader);
            const token = cookies.token;

            console.log("Token received:", !!token);

            if (!token) {
                console.log("Socket authentication failed: Token missing");
                return next(new Error("Auth required"));
            }

            if (!process.env.JWT_SECRET) {
                console.log("JWT_SECRET is missing");
                return next(new Error("Server authentication configuration error"));
            }

            const decodedToken = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            console.log("JWT verified successfully");

            socket.userId =
                decodedToken.userId ||
                decodedToken.id ||
                decodedToken._id;

            if (!socket.userId) {
                console.log("User ID missing in token");
                return next(new Error("User ID missing in token"));
            }

            next();

        } catch (error) {
            console.log("Socket authentication error:", error.message);
            next(new Error("Invalid token"));
        }
    });

    // Socket connection
    io.on("connection", (socket) => {

        console.log("User connected:", socket.userId);

        // Join personal room
        socket.join(`user:${socket.userId}`);

        console.log(`User joined room: user:${socket.userId}`);

        // Receive private chat message
        socket.on("chat_message", async (data, cb) => {

            try {

                console.log("Chat message received:", data);

                const { receiverId, content } = data || {};

                // Validate message
                if (
                    !receiverId ||
                    typeof content !== "string" ||
                    !content.trim()
                ) {
                    return cb?.({
                        success: false,
                        message: "Receiver and message content are required"
                    });
                }

                // Validate receiver ID
                if (!mongoose.Types.ObjectId.isValid(receiverId)) {
                    return cb?.({
                        success: false,
                        message: "Invalid receiver ID"
                    });
                }

                // Check receiver exists
                const receiverExists = await User.exists({
                    _id: receiverId
                });

                if (!receiverExists) {
                    return cb?.({
                        success: false,
                        message: "Receiver not found"
                    });
                }

                // Save message in database
                const message = await Message.create({
                    sender: socket.userId,
                    receiver: receiverId,
                    content: content.trim()
                });

                console.log("Message saved successfully:", message);

                // Send message to receiver's personal room
                io.to(`user:${receiverId}`).emit(
                    "receive_msg",
                    message
                );

                console.log("Message sent to receiver:", receiverId);

                // Send success response to sender
                cb?.({
                    success: true,
                    message
                });

            } catch (error) {

                console.error("Chat message error:", error);

                cb?.({
                    success: false,
                    message: "Failed to send message"
                });

            }

        });

        // Disconnect
        socket.on("disconnect", () => {
            console.log("User disconnected:", socket.userId);
        });

    });

};

module.exports = initializeChatSocket;
