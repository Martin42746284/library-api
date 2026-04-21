import express from 'express';
import {
    getAllAuthors,
    createAuthor,
    updateAuthor,
    deleteAuthor,
    getAuthorDetails
} from '../controllers/authorController.js';
import authenticate from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', getAllAuthors);
router.post('/', authenticate, createAuthor);
router.get('/:id', getAuthorDetails);
router.put('/:id', authenticate, updateAuthor);
router.delete('/:id', authenticate, deleteAuthor);

export default router;