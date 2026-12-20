const express = require('express');


const app = express();


// GET -- get information            // waxa weye markaan information rabtid
// POST -- post information          // waaa markaad information dirisid
// PUT -- update information         // update
// DELETE -- delete information      // delete

app.use(express.json()) // Middleware to parse JSON

// Routes

app.get('/', (req, res) => {   // req markuu  userka soodirsadey //res waxad uu userka celiyey
    res.send('Hello from Express!')
})


// POST router 
app.post('/users', (req, res) => {
    // getting user data
    
   const userData = req.body
    
    res.send(`User created with email : ${userData.email}`)
})


// PUT router 

app.put('/users/:id', (req, res) => {

    const userId = req.params.id;
    const userData = req.body;
    res.send(`User ${userId} updated with email : ${userData.email}`)
    
})


// DELETE router 

app.delete('/users/:id', (req, res) => {
  const userId = req.params.id;

  res.send(`User ${userId} deleted`)
  
})


app.get('/admin', (req, res) => {
    res.send('Hey welcome to admin route.')
});

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
})