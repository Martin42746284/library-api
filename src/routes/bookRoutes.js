import {
    getAllBooks, 
    getBookDetails, 
    createBook, 
    updateBook, 
    deleteBook} 
    from '../controllers/bookController.js';
import express from 'express';
import authenticate from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', getAllBooks);
router.get('/:id', getBookDetails);
router.post('/', authenticate, createBook);
router.put('/:id', authenticate, updateBook);
router.delete('/:id', authenticate, deleteBook);
export default router;