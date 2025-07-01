/**
 * תוכנת ביניים לבדיקת תקינות - Validation Middleware
 * 
 * קובץ זה אמור להכיל:
 * - סכמות בדיקה עבור כל סוגי הנתונים (Joi schemas)
 * - פונקציות middleware לבדיקת בקשות HTTP
 * - בדיקות תקינות מותאמות אישית
 * - הודעות שגיאה בעברית
 * 
 * דוגמה למימוש:
 * import Joi from 'joi';
 * import { Request, Response, NextFunction } from 'express';
 * import { PaymentMethod } from '../types';
 * 
 * // סכמת בדיקה עבור לקוח
 * const customerSchema = Joi.object({
 *   name: Joi.string()
 *     .required()
 *     .trim()
 *     .max(100)
 *     .messages({
 *       'string.empty': 'שם הלקוח הוא שדה חובה',
 *       'string.max': 'שם הלקוח לא יכול להיות ארוך מ-100 תווים'
 *     }),
 *   
 *   email: Joi.string()
 *     .email()
 *     .lowercase()
 *     .messages({
 *       'string.email': 'כתובת אימייל לא תקינה'
 *     }),
 *   
 *   phone: Joi.string()
 *     .pattern(/^[\d\-\+\(\)\s]+$/)
 *     .messages({
 *       'string.pattern.base': 'מספר טלפון לא תקין'
 *     }),
 *   
 *   taxId: Joi.string()
 *     .pattern(/^\d{9}$/)
 *     .messages({
 *       'string.pattern.base': 'מספר ח.פ./ת.ז. חייב להכיל 9 ספרות'
 *     }),
 *   
 *   address: Joi.string().max(200)
 * });
 * 
 * // סכמת בדיקה עבור פרטי תשלום
 * const paymentDetailsSchema = Joi.object({
 *   // עבור כרטיס אשראי
 *   lastFourDigits: Joi.when('method', {
 *     is: PaymentMethod.CREDIT,
 *     then: Joi.string()
 *       .pattern(/^\d{4}$/)
 *       .required()
 *       .messages({
 *         'string.pattern.base': '4 ספרות אחרונות חייבות להכיל 4 ספרות בלבד'
 *       }),
 *     otherwise: Joi.forbidden()
 *   }),
 *   
 *   installments: Joi.when('method', {
 *     is: PaymentMethod.CREDIT,
 *     then: Joi.number().integer().min(1).max(36).default(1),
 *     otherwise: Joi.forbidden()
 *   }),
 *   
 *   // עבור צ'ק והעברה בנקאית
 *   checkNumber: Joi.when('method', {
 *     is: [PaymentMethod.CHECK, PaymentMethod.BANK_TRANSFER],
 *     then: Joi.string().required(),
 *     otherwise: Joi.forbidden()
 *   }),
 *   
 *   bankNumber: Joi.when('method', {
 *     is: [PaymentMethod.CHECK, PaymentMethod.BANK_TRANSFER],
 *     then: Joi.string()
 *       .pattern(/^\d{2,3}$/)
 *       .required()
 *       .messages({
 *         'string.pattern.base': 'מספר בנק חייב להכיל 2-3 ספרות'
 *       }),
 *     otherwise: Joi.forbidden()
 *   }),
 *   
 *   accountNumber: Joi.when('method', {
 *     is: [PaymentMethod.CHECK, PaymentMethod.BANK_TRANSFER],
 *     then: Joi.string().required(),
 *     otherwise: Joi.forbidden()
 *   }),
 *   
 *   dueDate: Joi.when('method', {
 *     is: [PaymentMethod.CHECK, PaymentMethod.BANK_TRANSFER],
 *     then: Joi.date().min('now').required(),
 *     otherwise: Joi.forbidden()
 *   })
 * });
 * 
 * // סכמת בדיקה עבור תשלום
 * const paymentSchema = Joi.object({
 *   method: Joi.string()
 *     .valid(...Object.values(PaymentMethod))
 *     .required()
 *     .messages({
 *       'any.only': 'אופן התשלום לא תקין',
 *       'any.required': 'אופן התשלום הוא שדה חובה'
 *     }),
 *   
 *   amount: Joi.number()
 *     .positive()
 *     .precision(2)
 *     .required()
 *     .messages({
 *       'number.positive': 'סכום התשלום חייב להיות חיובי',
 *       'any.required': 'סכום התשלום הוא שדה חובה'
 *     }),
 *   
 *   details: paymentDetailsSchema
 * });
 * 
 * // סכמת בדיקה עבור הכנסה
 * const incomeSchema = Joi.object({
 *   receiptNumber: Joi.string()
 *     .pattern(/^\d{6,}$/)
 *     .messages({
 *       'string.pattern.base': 'מספר קבלה חייב להכיל לפחות 6 ספרות'
 *     }),
 *   
 *   date: Joi.date()
 *     .max('now')
 *     .required()
 *     .messages({
 *       'date.max': 'תאריך לא יכול להיות בעתיד',
 *       'any.required': 'תאריך הוא שדה חובה'
 *     }),
 *   
 *   customer: Joi.string()
 *     .pattern(/^[0-9a-fA-F]{24}$/)
 *     .required()
 *     .messages({
 *       'string.pattern.base': 'מזהה לקוח לא תקין',
 *       'any.required': 'לקוח הוא שדה חובה'
 *     }),
 *   
 *   amount: Joi.number()
 *     .positive()
 *     .precision(2)
 *     .required()
 *     .messages({
 *       'number.positive': 'הסכום חייב להיות חיובי',
 *       'any.required': 'סכום הוא שדה חובה'
 *     }),
 *   
 *   vatAmount: Joi.number()
 *     .min(0)
 *     .precision(2)
 *     .default(0)
 *     .messages({
 *       'number.min': 'סכום המע"מ לא יכול להיות שלילי'
 *     }),
 *   
 *   payment: paymentSchema.required(),
 *   
 *   description: Joi.string()
 *     .max(500)
 *     .messages({
 *       'string.max': 'התיאור לא יכול להיות ארוך מ-500 תווים'
 *     })
 * });
 * 
 * // סכמת בדיקה עבור הוצאה
 * const expenseSchema = Joi.object({
 *   referenceNumber: Joi.string()
 *     .required()
 *     .messages({
 *       'any.required': 'מספר אסמכתא הוא שדה חובה'
 *     }),
 *   
 *   date: Joi.date()
 *     .max('now')
 *     .required()
 *     .messages({
 *       'date.max': 'תאריך לא יכול להיות בעתיד',
 *       'any.required': 'תאריך הוא שדה חובה'
 *     }),
 *   
 *   supplier: Joi.string()
 *     .pattern(/^[0-9a-fA-F]{24}$/)
 *     .required()
 *     .messages({
 *       'string.pattern.base': 'מזהה ספק לא תקין',
 *       'any.required': 'ספק הוא שדה חובה'
 *     }),
 *   
 *   category: Joi.string()
 *     .pattern(/^[0-9a-fA-F]{24}$/)
 *     .required()
 *     .messages({
 *       'string.pattern.base': 'מזהה קטגוריה לא תקין',
 *       'any.required': 'קטגוריה היא שדה חובה'
 *     }),
 *   
 *   amount: Joi.number()
 *     .positive()
 *     .precision(2)
 *     .required(),
 *   
 *   vatAmount: Joi.number()
 *     .min(0)
 *     .precision(2)
 *     .default(0),
 *   
 *   payment: paymentSchema.required(),
 *   
 *   description: Joi.string().max(500)
 * });
 * 
 * // פונקציית עזר ליצירת middleware בדיקה
 * const createValidationMiddleware = (schema: Joi.ObjectSchema) => {
 *   return (req: Request, res: Response, next: NextFunction) => {
 *     const { error, value } = schema.validate(req.body, {
 *       abortEarly: false, // מחזיר את כל השגיאות ולא רק הראשונה
 *       allowUnknown: true // מאפשר שדות נוספים
 *     });
 * 
 *     if (error) {
 *       const errorMessages = error.details.map(detail => detail.message);
 *       return res.status(400).json({
 *         success: false,
 *         error: 'שגיאות בנתונים שנשלחו',
 *         details: errorMessages
 *       });
 *     }
 * 
 *     req.body = value; // מעדכן את הבקשה עם הנתונים המאומתים
 *     next();
 *   };
 * };
 * 
 * // ייצוא פונקציות middleware
 * export const validateCustomer = createValidationMiddleware(customerSchema);
 * export const validateIncome = createValidationMiddleware(incomeSchema);
 * export const validateExpense = createValidationMiddleware(expenseSchema);
 * 
 * // בדיקת תקינות עבור פרמטרי דוחות
 * export const validateReportParams = (req: Request, res: Response, next: NextFunction) => {
 *   const schema = Joi.object({
 *     startDate: Joi.date().required(),
 *     endDate: Joi.date().min(Joi.ref('startDate')).required(),
 *     customerId: Joi.string().pattern(/^[0-9a-fA-F]{24}$/),
 *     categoryId: Joi.string().pattern(/^[0-9a-fA-F]{24}$/),
 *     paymentMethod: Joi.string().valid(...Object.values(PaymentMethod))
 *   });
 * 
 *   const { error, value } = schema.validate(req.query);
 *   
 *   if (error) {
 *     return res.status(400).json({
 *       success: false,
 *       error: 'פרמטרי הדוח לא תקינים',
 *       details: error.details.map(detail => detail.message)
 *     });
 *   }
 * 
 *   req.query = value;
 *   next();
 * };
 */

// TODO: להוסיף את הקוד לעיל
