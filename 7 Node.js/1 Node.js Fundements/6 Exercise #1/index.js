const express = require('express');

const app = express();

let books = [ 
    { id: 1, title: "Financial Accounts", author: 2000 },
    { id: 2, title: "css", author: 1995 },
    { id: 3, title: "Node.js", author: 2009 },
    { id: 4, title: "Tailwind.css", author: 2018 },
    { id: 5, title: "React.js", author: 2015 }
]

app.use(express.json())

app.get('/', (req, res) => {
    res.json(books)
})

app.post('/books', (req, res) => { 
   const bookData = req.body
    const bookUser = { id: books.length + 1, title: bookData.title, author: bookData.author }
    books.push(bookUser)
    res.status(201).json(bookUser)  
})


 // One user
app.get('/books/:id', (req, res) => {
    const book = books.find(book => book.id == req.params.id)
    if (!book) return res.status(404).send('Book not fund');
    res.json(book)
})

// PUT router 
app.put('/books/:id', (req, res) => {
 const book = books.find(book => book.id == req.params.id)
 if (!book) return res.status(404).send('Books not fund');
    book.title = req.body.title;
    book.author = req.body.author;
    res.json(books)
})


// DELETE router 
app.delete('/books/:id', (req, res) => {
    books = books.filter(books => books.id != req.params.id)
   res.send(`User ${req.params.id} deleted`)
})




app.listen(3000, () => {
    console.log("Exercise http://localhost:3000");
})