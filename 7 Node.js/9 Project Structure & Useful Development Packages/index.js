const express = require('express');
const userRoutes = require('./routes/users')
const postRoutes = require('./routes/post')
require('dotenv').config();
const cors = require('cors')
const morgan = require('morgan')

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

console.log();

// // POST router 
// app.post('/users', (req, res) => {
//     // getting user data
    
//    const userData = req.body

//     const newUser = {
//     id: users.length + 1,
//     name: userData.name
//     }

//     users.push(newUser)

//     res.status(201).json(newUser)
    
// })


// app.get('/users/:id', (req, res) => {

//     const user = users.find(u => u.id == req.params.id)

//     if (!user) return res.status(404).send('User not fund');

//     res.json(user)
    
// })
// // PUT router 

// app.put('/users/:id', (req, res) => {

//  const user = users.find(u => u.id == req.params.id)

//  if (!user) return res.status(404).send('User not fund');

//     user.name = req.body.name;
//     res.json(users)
// })

// // DELETE router 

// app.delete('/users/:id', (req, res) => {

//     users = users.filter(u => u.id != req.params.id)

//    res.send(`User ${req.params.id} deleted`)
  
// })

// app.get('/admin', (req, res) => {
//     res.send('Hey welcome to admin route.')
// });

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost: ${PORT}`);
})