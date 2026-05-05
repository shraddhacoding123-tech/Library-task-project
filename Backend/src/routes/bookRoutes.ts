import { Router } from 'express';
import { BookController } from '../controller/bookController';
import { authenticateToken, requireAdmin } from '../middleware/authMiddleware';

const router = Router();

// Protected routes
router.get('/', authenticateToken, BookController.getAllBooks);           // All authenticated users
router.post('/', authenticateToken, requireAdmin, BookController.createBook);  // Admin only
router.put('/:id', authenticateToken, requireAdmin, BookController.updateBook); // Admin only
router.delete('/:id', authenticateToken, requireAdmin, BookController.deleteBook); // Admin only
router.patch('/:id/status', authenticateToken, BookController.updateBookStatus); // All authenticated users

export default router;