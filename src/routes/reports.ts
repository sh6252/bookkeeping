import express from 'express';
import {
  getIncomeVsExpenseReport,
  getDetailedIncomeReport,
  getDetailedExpenseReport,
  getCashFlowReport,
  getGeneralSummaryReport
} from '../controllers/reportController';
import { asyncHandler } from '../middleware/errorHandler';

const router = express.Router();

// דוח הכנסות מול הוצאות
router.get('/income-vs-expense', asyncHandler(getIncomeVsExpenseReport));

// דוחות מפורטים
router.get('/income-detailed', asyncHandler(getDetailedIncomeReport));
router.get('/expense-detailed', asyncHandler(getDetailedExpenseReport));

// דוח תזרים מזומנים
router.get('/cash-flow', asyncHandler(getCashFlowReport));

// דוח סיכום כללי
router.get('/summary', asyncHandler(getGeneralSummaryReport));

export default router;
