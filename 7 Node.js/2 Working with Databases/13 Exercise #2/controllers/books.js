const Book = require('../models/Book')

exports.createBook = async (req, res) => {
    console.log("res.body", req.body);
    const book = new Book(req.body);
    const saved = await book.save();
    res.status(201).json(saved);
}

exports.realBook = async (req, res) => {
    const books = await Book.find();
    res.json(books)
}

exports.realBookAll = async (req,res) => {
    console.log("req.params.id", req.params.id);
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).send('Books not fund');
    res.json(book)
}

exports.updateBook = async (req, res) => {
    const { id } = req.params;
    try {
        const updateBook = await Book.findByIdAndUpdate(id, req.body,{ new: true });
           if(!updateBook) {
            return res.status(404).send('Books not fund')
        }
        res.json(updateBook)
    } catch (err) {
      res.status(500).send("Server error")
    }
}

exports.deleteBook = async (req, res) => {
     const { id } = req.params;
     try {
        const  deleteBook = await Book.findByIdAndDelete(id)
        if (!deleteBook) {
            return res.status(404).send('Books not fund')
        }
        res.send(`Book with id ${id} deleted`)
     } catch (err) {
        req.status(500).send('Server error')
     }
}