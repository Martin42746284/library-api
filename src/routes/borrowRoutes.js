import express from 'express';
import {
    getAllBorrows,
    createBorrow,
    returnBorrow
} from '../controllers/borrowController.js';
import authenticate from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', authenticate, getAllBorrows);
router.post('/', authenticate, createBorrow);
router.patch('/:id/return', authenticate, returnBorrow);
export default router;