
import express from 'express';
const router = express.Router();

import { createBook, realBook, realBookAll, updateBook, deleteBook } from '../controllers/books.js';


router.post('/create', createBook);
router.get('/', realBook);
router.get('/:id', realBookAll);
router.put('/update/:id', updateBook);
router.delete('/delete/:id', deleteBook);

export default router