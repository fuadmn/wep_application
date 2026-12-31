import express from "express";
import bookRoutes from "./routes/books.js";
import cors from "cors";
import dotenv from "dotenv"
dotenv.config();
import morgan from "morgan";
import mongoose from "mongoose";
import { logger } from './middlewares/logger.js';
import { notFound } from './middlewares/notFound.js';
import authRoute from './routes/auth.js'
import adminRoutes from './routes/admin.js'

import { errorHandler } from './middlewares/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 3000

app.use(express.json())
app.use(cors(
    {
        origin: ["http://http://localhost:5879","http://http://dugsiye.com"]
    }
))

app.use(morgan('short'))

app.use(logger);

app.use('/books', bookRoutes);
app.use('/auth', authRoute);
app.use('/admin', adminRoutes);

app.use(notFound);

app.use(errorHandler)

mongoose.connect(process.env.MONGO_URI)
     .then(() => console.log('✅ MongoDB connected locally'))
     .catch((err) => console.log("❌ Connection err:", err))
app.listen(PORT, ()=> {
    console.log(`Server is running on http://localhost: ${PORT}`);
    
})

