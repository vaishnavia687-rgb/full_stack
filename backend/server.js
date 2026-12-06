
const express = require('express');
const app = express();

const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const cors = require('cors');

require('dotenv').config();

const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorMiddleware');

const aiRoutes = require('./routes/aiRoutes');

const http = require('http');
const { Server } = require('socket.io');

// MongoDB connection
connectDB()
    .then(() => console.log("Database connected"))
    .catch((err) => console.log(err));

// Create HTTP server
const server = http.createServer(app);

// Express CORS configuration
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

// Middleware
app.use(helmet());
app.use(cookieParser());
app.use(express.json());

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

// Routes
app.use('/auth', require('./routes/authRoutes'));
app.use('/tasks', require('./routes/taskRoutes'));
app.use('/api', require('./routes/uploadRoutes'));
app.use('/ai', aiRoutes);

app.get('/api', (req, res) => {
    console.log(res.getHeaders());
    res.send("Get api working");
});

// Error handling
app.use(errorHandler);

// Start server
server.listen(3000, () => {
    console.log('Server running on port 3000');
});
