/**
 * בקר הכנסות - Income Controller
 * 
 * קובץ זה אמור להכיל:
 * - פונקציות לטיפול בבקשות HTTP עבור הכנסות
 * - פונקציות CRUD (יצירה, קריאה, עדכון, מחיקה)
 * - יצירת קבלות PDF
 * - חיפוש וסינון הכנסות
 * - בדיקות תקינות נתונים
 * 
 * דוגמה למימוש:
 * import { Request, Response } from 'express';
 * import { Income } from '../models/Income';
 * import { Customer } from '../models/Customer';
 * import { pdfService } from '../services/pdfService';
 * import { ApiResponse } from '../types';
 * 
 * // קבלת כל ההכנסות עם אפשרויות סינון
 * export const getIncomes = async (req: Request, res: Response) => {
 *   try {
 *     const { 
 *       page = 1, 
 *       limit = 10, 
 *       startDate, 
 *       endDate, 
 *       customerId, 
 *       paymentMethod 
 *     } = req.query;
 * 
 *     const filter: any = {};
 *     
 *     if (startDate && endDate) {
 *       filter.date = { 
 *         $gte: new Date(startDate as string), 
 *         $lte: new Date(endDate as string) 
 *       };
 *     }
 *     
 *     if (customerId) filter.customer = customerId;
 *     if (paymentMethod) filter['payment.method'] = paymentMethod;
 * 
 *     const incomes = await Income.find(filter)
 *       .populate('customer', 'name email')
 *       .sort({ date: -1 })
 *       .limit(Number(limit) * 1)
 *       .skip((Number(page) - 1) * Number(limit));
 * 
 *     const total = await Income.countDocuments(filter);
 * 
 *     const response: ApiResponse<any> = {
 *       success: true,
 *       data: {
 *         incomes,
 *         pagination: {
 *           currentPage: Number(page),
 *           totalPages: Math.ceil(total / Number(limit)),
 *           totalItems: total,
 *           itemsPerPage: Number(limit)
 *         }
 *       }
 *     };
 * 
 *     res.json(response);
 *   } catch (error) {
 *     res.status(500).json({
 *       success: false,
 *       error: 'שגיאה בקבלת רשימת ההכנסות'
 *     });
 *   }
 * };
 * 
 * // יצירת הכנסה חדשה
 * export const createIncome = async (req: Request, res: Response) => {
 *   try {
 *     const incomeData = req.body;
 *     
 *     // יצירת מספר קבלה אוטומטי אם לא סופק
 *     if (!incomeData.receiptNumber) {
 *       incomeData.receiptNumber = await Income.generateReceiptNumber();
 *     }
 * 
 *     const income = new Income(incomeData);
 *     await income.save();
 *     
 *     // אכלוס נתוני הלקוח
 *     await income.populate('customer', 'name email phone');
 * 
 *     const response: ApiResponse<typeof income> = {
 *       success: true,
 *       data: income,
 *       message: 'ההכנסה נוצרה בהצלחה'
 *     };
 * 
 *     res.status(201).json(response);
 *   } catch (error) {
 *     res.status(400).json({
 *       success: false,
 *       error: error.message || 'שגיאה ביצירת ההכנסה'
 *     });
 *   }
 * };
 * 
 * // קבלת הכנסה ספציפית
 * export const getIncomeById = async (req: Request, res: Response) => {
 *   try {
 *     const income = await Income.findById(req.params.id)
 *       .populate('customer');
 * 
 *     if (!income) {
 *       return res.status(404).json({
 *         success: false,
 *         error: 'הכנסה לא נמצאה'
 *       });
 *     }
 * 
 *     res.json({
 *       success: true,
 *       data: income
 *     });
 *   } catch (error) {
 *     res.status(500).json({
 *       success: false,
 *       error: 'שגיאה בקבלת ההכנסה'
 *     });
 *   }
 * };
 * 
 * // עדכון הכנסה
 * export const updateIncome = async (req: Request, res: Response) => {
 *   try {
 *     const income = await Income.findByIdAndUpdate(
 *       req.params.id,
 *       req.body,
 *       { new: true, runValidators: true }
 *     ).populate('customer');
 * 
 *     if (!income) {
 *       return res.status(404).json({
 *         success: false,
 *         error: 'הכנסה לא נמצאה'
 *       });
 *     }
 * 
 *     res.json({
 *       success: true,
 *       data: income,
 *       message: 'ההכנסה עודכנה בהצלחה'
 *     });
 *   } catch (error) {
 *     res.status(400).json({
 *       success: false,
 *       error: error.message || 'שגיאה בעדכון ההכנסה'
 *     });
 *   }
 * };
 * 
 * // מחיקת הכנסה
 * export const deleteIncome = async (req: Request, res: Response) => {
 *   try {
 *     const income = await Income.findByIdAndDelete(req.params.id);
 * 
 *     if (!income) {
 *       return res.status(404).json({
 *         success: false,
 *         error: 'הכנסה לא נמצאה'
 *       });
 *     }
 * 
 *     res.json({
 *       success: true,
 *       message: 'ההכנסה נמחקה בהצלחה'
 *     });
 *   } catch (error) {
 *     res.status(500).json({
 *       success: false,
 *       error: 'שגיאה במחיקת ההכנסה'
 *     });
 *   }
 * };
 * 
 * // יצירת קבלה PDF
 * export const generateReceiptPDF = async (req: Request, res: Response) => {
 *   try {
 *     const income = await Income.findById(req.params.id)
 *       .populate('customer');
 * 
 *     if (!income) {
 *       return res.status(404).json({
 *         success: false,
 *         error: 'הכנסה לא נמצאה'
 *       });
 *     }
 * 
 *     const pdfBuffer = await pdfService.generateReceipt(income);
 *     
 *     // עדכון תאריך הדפסת הקבלה
 *     income.receiptPrintDate = new Date();
 *     await income.save();
 * 
 *     res.setHeader('Content-Type', 'application/pdf');
 *     res.setHeader('Content-Disposition', `attachment; filename="receipt-${income.receiptNumber}.pdf"`);
 *     res.send(pdfBuffer);
 *   } catch (error) {
 *     res.status(500).json({
 *       success: false,
 *       error: 'שגיאה ביצירת קבלה PDF'
 *     });
 *   }
 * };
 */

// TODO: להוסיף את הקוד לעיל
