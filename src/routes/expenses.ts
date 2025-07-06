import express from 'express';
import {
  getExpenses,
  createExpense,
  getExpenseById,
  updateExpense,
  deleteExpense,
  uploadExpenseDocument,
  createExpenseFromPDF,
  getExpensesByCategory,
  getExpensesByPaymentMethod,
  uploadMiddleware
} from '../controllers/expenseController';
import { asyncHandler } from '../middleware/errorHandler';

const router = express.Router();

// נתיבים עבור הוצאות
router.get('/', asyncHandler(getExpenses));
router.post('/', asyncHandler(createExpense));
router.get('/:id', asyncHandler(getExpenseById));
router.put('/:id', asyncHandler(updateExpense));
router.delete('/:id', asyncHandler(deleteExpense));

// נתיבים עבור העלאת קבצים
router.post('/upload', uploadMiddleware, asyncHandler(uploadExpenseDocument));
router.post('/from-pdf', uploadMiddleware, asyncHandler(createExpenseFromPDF));

// נתיבים עבור ניתוח נתונים
router.get('/analytics/by-category', asyncHandler(getExpensesByCategory));
router.get('/analytics/by-payment-method', asyncHandler(getExpensesByPaymentMethod));

export default router;
