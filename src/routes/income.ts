/**
 * נתיבי הכנסות - Income Routes
 * 
 * קובץ זה אמור להכיל:
 * - הגדרת נתיבי API עבור הכנסות
 * - חיבור לפונקציות הבקר (Controller)
 * - הגדרת middleware לבדיקת תקינות
 * - הגדרת הרשאות (אם נדרש)
 * 
 * דוגמה למימוש:
 * import { Router } from 'express';
 * import {
 *   getIncomes,
 *   createIncome,
 *   getIncomeById,
 *   updateIncome,
 *   deleteIncome,
 *   generateReceiptPDF
 * } from '../controllers/incomeController';
 * import { validateIncome } from '../middleware/validation';
 * 
 * const router = Router();
 * 
 * // GET /api/income - קבלת כל ההכנסות
 * // תמיכה בפרמטרים:
 * // - page: מספר עמוד (ברירת מחדל: 1)
 * // - limit: מספר פריטים בעמוד (ברירת מחדל: 10)
 * // - startDate: תאריך התחלה לסינון
 * // - endDate: תאריך סיום לסינון
 * // - customerId: מזהה לקוח לסינון
 * // - paymentMethod: אופן תשלום לסינון
 * router.get('/', getIncomes);
 * 
 * // POST /api/income - יצירת הכנסה חדשה
 * // נדרש body עם פרטי ההכנסה
 * router.post('/', validateIncome, createIncome);
 * 
 * // GET /api/income/:id - קבלת הכנסה ספציפית
 * router.get('/:id', getIncomeById);
 * 
 * // PUT /api/income/:id - עדכון הכנסה
 * router.put('/:id', validateIncome, updateIncome);
 * 
 * // DELETE /api/income/:id - מחיקת הכנסה
 * router.delete('/:id', deleteIncome);
 * 
 * // GET /api/income/:id/pdf - הורדת קבלה PDF
 * router.get('/:id/pdf', generateReceiptPDF);
 * 
 * export default router;
 * 
 * // דוגמה לשימוש ב-API:
 * // 
 * // יצירת הכנסה חדשה:
 * // POST /api/income
 * // {
 * //   "customer": "64a1b2c3d4e5f6789abcdef0",
 * //   "amount": 1000,
 * //   "vatAmount": 170,
 * //   "payment": {
 * //     "method": "cash",
 * //     "amount": 1170
 * //   },
 * //   "description": "תשלום עבור שירותים"
 * // }
 * //
 * // קבלת הכנסות עם סינון:
 * // GET /api/income?startDate=2024-01-01&endDate=2024-12-31&paymentMethod=credit
 * //
 * // הורדת קבלה PDF:
 * // GET /api/income/64a1b2c3d4e5f6789abcdef0/pdf
 */

// TODO: להוסיף את הקוד לעיל
