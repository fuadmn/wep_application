import express from "express";
import cors from "cors";
import dotenv from "dotenv"
dotenv.config();
import morgan from "morgan";
import mongoose from "mongoose";
import authRoute from './routes/auth.js'
import adminRoutes from './routes/admin.js'

const app = express();
const PORT = process.env.PORT || 3000

app.use(express.json())
app.use(cors(
    {
        origin: ["http://http://localhost:5879","http://http://dugsiye.com"]
    }
))

app.use(morgan('short'))


app.use('/auth', authRoute)
app.use('/admin', adminRoutes);



mongoose.connect(process.env.MONGO_URI)
     .then(() => console.log('✅ MongoDB connected locally'))
     .catch((err) => console.log("❌ Connection err:", err))
app.listen(PORT, ()=> {
    console.log(`Server is running on http://localhost: ${PORT}`);
    
})

