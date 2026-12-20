const express = require('express');


const app = express();


// GET -- get information            // waxa weye markaan information rabtid
// POST -- post information          // waaa markaad information dirisid
// PUT -- update information         // update
// DELETE -- delete information      // delete

// Routes // wadaayink 

app.get('/', (req, res) => {   // req markuu  userka soodirsadey //res waxad uu userka celiyey
    res.send('Hello from Express!')
})

app.get('/admin', (req, res) => {
    res.send('Hey welcome to admin route.')
});

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
})