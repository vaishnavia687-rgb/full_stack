const express = require('express')
const app=express()

const helmet=require('helmet')
const cookiesPaser=require('cookie-parser')
const cors=require('cors')
const connectDB=require('./config/db')
const errorHandler=require('./middleware/errorMiddleware')
require('dotenv').config()
connectDB()
    .then(() => console.log("Database connected"))
    .catch((err) => console.log(err));
app.use(cors())

app.use(helmet())
app.use(cookiesPaser())
app.use(express.json()) //access data from req it will convert raw data into json format
app.use('/auth',require('./routes/authRoutes'))
app.use('/tasks',require('./routes/taskRoutes'))
app.use('/api',require('./routes/uploadRoutes'))

app.get('/api', (req,res)=>{
    console.log(res.getHeaders());
    res.send("Get api working")
})
app.use(errorHandler)
app.listen(3000,()=>{
    console.log('server running on 3000');
})