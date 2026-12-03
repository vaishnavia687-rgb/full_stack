
const express = require('express');
const app = express();

const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const cors = require('cors');

require('dotenv').config();

const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorMiddleware');

const aiRoutes = require('./routes/aiRoutes');

connectDB()
    .then(() => console.log("Database connected"))
    .catch((err) => console.log(err));

app.use(cors());
app.use(helmet());
app.use(cookieParser());
app.use(express.json());

app.use('/auth', require('./routes/authRoutes'));
app.use('/tasks', require('./routes/taskRoutes'));
app.use('/api', require('./routes/uploadRoutes'));
app.use('/ai', aiRoutes);

app.get('/api', (req, res) => {
    console.log(res.getHeaders());
    res.send("Get api working");
});

app.use(errorHandler);

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
