
import { useEffect, useState } from "react";
import socket from "./socket";

const SocketDemo = () => {

    const [message, setMessage] = useState("");
    const [receiverId, setReceiverId] = useState("");
    const [receivedMessages, setReceivedMessages] = useState([]);
    const [status, setStatus] = useState("Connecting...");
    const [sending, setSending] = useState(false);

    // Get logged-in user details
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const currentUserId = user?.id;

    useEffect(() => {

        const handleConnect = () => {
            console.log("Connected successfully");
            console.log("Socket ID:", socket.id);
            setStatus("Connected");
        };

        const handleConnectError = (error) => {
            console.log("Connection error:", error.message);
            setStatus("Connection failed: " + error.message);
        };

        // Receive private messages
        const handleReceiveMessage = (data) => {
            console.log("Received message:", data);

            setReceivedMessages((prevMessages) => [
                ...prevMessages,
                {
                    ...data,
                    type: "received"
                }
            ]);
        };

        const handleDisconnect = () => {
            console.log("Disconnected");
            setStatus("Disconnected");
        };

        // Register socket listeners
        socket.on("connect", handleConnect);
        socket.on("connect_error", handleConnectError);
        socket.on("receive_msg", handleReceiveMessage);
        socket.on("disconnect", handleDisconnect);

        socket.connect();

        return () => {
            socket.off("connect", handleConnect);
            socket.off("connect_error", handleConnectError);
            socket.off("receive_msg", handleReceiveMessage);
            socket.off("disconnect", handleDisconnect);

            socket.disconnect();
        };

    }, []);

    // Send private message
    const sendMessage = () => {

        if (!message.trim()) {
            alert("Please enter a message");
            return;
        }

        if (!receiverId.trim()) {
            alert("Please enter receiver's User ID");
            return;
        }

        if (receiverId.trim() === currentUserId) {
            alert("You cannot send a private message to yourself");
            return;
        }

        if (!socket.connected) {
            alert("Socket is not connected. Please wait.");
            return;
        }

        setSending(true);

        socket.emit(
            "chat_message",
            {
                receiverId: receiverId.trim(),
                content: message.trim()
            },
            (response) => {

                console.log("Server response:", response);

                if (response?.success) {

                    // Display sent message
                    setReceivedMessages((prevMessages) => [
                        ...prevMessages,
                        {
                            ...response.message,
                            type: "sent"
                        }
                    ]);

                    setMessage("");

                    console.log("Message sent successfully");

                } else {
                    alert(response?.message || "Message failed");
                }

                setSending(false);
            }
        );
    };

    return (
        <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow-md space-y-4">

            <h2 className="text-2xl font-bold">
                Socket Private Chat
            </h2>

            {/* Connection Status */}
            <p className="text-sm">
                Connection Status:{" "}
                <span className={socket.connected ? "text-green-600" : "text-red-600"}>
                    {status}
                </span>
            </p>

            {/* Current User ID */}
            <div>
                <label
                    htmlFor="currentUserId"
                    className="block font-semibold mb-1"
                >
                    Your User ID
                </label>

                <input
                    id="currentUserId"
                    type="text"
                    value={currentUserId || "User not logged in"}
                    readOnly
                    className="w-full border rounded p-2 bg-gray-100"
                />
            </div>

            {/* Receiver ID */}
            <div>
                <label
                    htmlFor="receiverId"
                    className="block font-semibold mb-1"
                >
                    Receiver's MongoDB User ID
                </label>

                <input
                    id="receiverId"
                    type="text"
                    placeholder="Enter receiver's User ID"
                    value={receiverId}
                    onChange={(e) => setReceiverId(e.target.value)}
                    className="w-full border rounded p-2"
                />
            </div>

            {/* Message Input */}
            <div>
                <label
                    htmlFor="chatMessage"
                    className="block font-semibold mb-1"
                >
                    Message
                </label>

                <input
                    id="chatMessage"
                    type="text"
                    placeholder="Enter your message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            sendMessage();
                        }
                    }}
                    className="w-full border rounded p-2"
                />
            </div>

            {/* Send Button */}
            <button
                type="button"
                onClick={sendMessage}
                disabled={sending || !socket.connected}
                className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
            >
                {sending ? "Sending..." : "Send Message"}
            </button>

            <hr />

            {/* Received Messages */}
            <h3 className="text-lg font-bold">
                Chat Messages
            </h3>

            {receivedMessages.length === 0 ? (
                <p className="text-gray-500">
                    No messages yet.
                </p>
            ) : (
                receivedMessages.map((msg, index) => (
                    <div
                        key={msg._id || index}
                        className={`p-3 rounded mb-2 ${
                            msg.type === "sent"
                                ? "bg-blue-100 text-right"
                                : "bg-green-100 text-left"
                        }`}
                    >
                        <p className="font-semibold">
                            {msg.type === "sent" ? "You" : "Received"}
                        </p>

                        <p>{msg.content}</p>
                    </div>
                ))
            )}

        </div>
    );
};

export default SocketDemo;
