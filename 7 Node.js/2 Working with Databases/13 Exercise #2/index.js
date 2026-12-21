const express = require("express");
const bookRoutes = require('./routes/books')
const cors = require('cors');
require('dotenv').config();
const morgan = require("morgan");
const mongoose = require("mongoose");


const app = express();
const PORT = process.env.PORT || 3000

app.use(express.json())
app.use(cors(
    {
        origin: ["http://http://localhost:5879","http://http://dugsiye.com"]
    }
))

app.use(morgan('short'))


app.use('/books', bookRoutes);



mongoose.connect(process.env.MONGO_URI)
     .then(() => console.log('✅ MongoDB connected locally'))
     .catch((err) => console.log("❌ Connection err:", err))
app.listen(PORT, ()=> {
    console.log(`Server is running on http://localhost: ${PORT}`);
    
})

