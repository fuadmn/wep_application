
const express = require('express');
const router = express.Router();

const { createBook, realBook, realBookAll, updateBook, deleteBook } = require('../controllers/books');


router.post('/create', createBook);
router.get('/', realBook);
router.get('/:id', realBookAll);
router.put('/update/:id', updateBook);
router.delete('/delete/:id', deleteBook);

module.exports = router