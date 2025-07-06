import express from 'express';
import {
  getIncomes,
  createIncome,
  getIncomeById,
  updateIncome,
  deleteIncome,
  generateReceiptPDF,
  getIncomesByCustomer,
  getIncomesByPaymentMethod,
  getIncomesByDate
} from '../controllers/incomeController';
import { asyncHandler } from '../middleware/errorHandler';

const router = express.Router();

// נתיבים עבור הכנסות
router.get('/', asyncHandler(getIncomes));
router.post('/', asyncHandler(createIncome));
router.get('/:id', asyncHandler(getIncomeById));
router.put('/:id', asyncHandler(updateIncome));
router.delete('/:id', asyncHandler(deleteIncome));

// נתיבים עבור קבלות PDF
router.get('/:id/receipt', asyncHandler(generateReceiptPDF));

// נתיבים עבור ניתוח נתונים
router.get('/analytics/by-customer', asyncHandler(getIncomesByCustomer));
router.get('/analytics/by-payment-method', asyncHandler(getIncomesByPaymentMethod));
router.get('/analytics/by-date', asyncHandler(getIncomesByDate));

export default router;
