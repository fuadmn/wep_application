import express from 'express';
import userRoutes from './routes/users.js';
import postRoutes from './routes/post.js';
import authRoute from './routes/auth.js'
import adminRoutes from './routes/admin.js'
import uploadRoutes from './routes/upload.js'

import dotenv from 'dotenv'
import { logger } from './middlewares/logger.js';
import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';

dotenv.config();
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';



const app = express();
const PORT = process.env.PORT || 3000

// GET -- get information            // waxa weye markaan information rabtid
// POST -- post information          // waaa markaad information dirisid
// PUT -- update information         // update
// DELETE -- delete information      // delete


// Sample in-memory data
let users = [
    { id: 1, name: 'Ayaan'},
    { id: 2, name: 'Fatima'},
    { id: 3, name: 'Zubeyr'}
]

app.use(express.json()) // Middleware to parse JSON
app.use(cors(
    {
        origin: ["http://http://localhost:5879","http://http://dugsiye.com"]
    }
))

// app.use(morgan('dev'))
// app.use(morgan('combined'))
// app.use(morgan('common'))
app.use(morgan('short'))

// custom middlewares
app.use(logger);

// Routes

// router middlewere

// diiwan galin routes
app.use('/users', userRoutes);
app.use('/post', postRoutes);
app.use('/auth', authRoute);
app.use('/admin', adminRoutes);
app.use('/upload', uploadRoutes);


app.get('/', (req, res) => {   // req markuu  userka soodirsadey //res waxad uu userka celiyey
    res.json(users)
})
// last router-level middleware
app.use(notFound);

app.use(errorHandler)

// connect to mongodb

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB connected locally"))
    .catch((err) => console.log("❌ Connection err:", err))

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost: ${PORT}`);
})