const express = require('express');
const userRoutes = require('./routes/users')
const postRoutes = require('./routes/post')
require('dotenv').config();
const cors = require('cors')
const morgan = require('morgan')
const mongoose = require('mongoose')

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


// Routes

// router middlewere

// diiwan galin routes
app.use('/users', userRoutes);
app.use('/post', postRoutes);


app.get('/', (req, res) => {   // req markuu  userka soodirsadey //res waxad uu userka celiyey
    res.json(users)
})

// connect to mongodb

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB connected locally"))
    .catch((err) => console.log("❌ Connection err:", err))

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost: ${PORT}`);
})