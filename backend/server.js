
require('dotenv').config();

const http = require('http');
const { Server } = require('socket.io');

const app = require('./app');
const connectDB = require('./config/db');

// Create HTTP server
const server = http.createServer(app);

// Socket.IO configuration
const io = new Server(server, {
    cors: {
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST'],
        credentials: true
    }
});

// Initialize private chat socket
require('./sockets/chatSocket')(io);

// Start server after database connection
const PORT = process.env.PORT || 3000;

connectDB()
    .then(() => {
        console.log('Database connected');

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Database connection failed:', error.message);
        process.exit(1);
    });

module.exports = { app, server, io };
