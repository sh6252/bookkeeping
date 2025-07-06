import { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';

// ולידציה עבור הכנסות
export const validateIncome = [
  body('description').notEmpty().withMessage('תיאור הוא שדה חובה'),
  body('amount').isNumeric().withMessage('סכום חייב להיות מספר'),
  body('customer').isMongoId().withMessage('מזהה לקוח לא תקין'),
  
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'נתונים לא תקינים',
        details: errors.array()
      });
    }
    next();
  }
];

// ולידציה עבור הוצאות
export const validateExpense = [
  body('description').notEmpty().withMessage('תיאור הוא שדה חובה'),
  body('amount').isNumeric().withMessage('סכום חייב להיות מספר'),
  body('supplier').isMongoId().withMessage('מזהה ספק לא תקין'),
  body('category').isMongoId().withMessage('מזהה קטגוריה לא תקין'),
  
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'נתונים לא תקינים',
        details: errors.array()
      });
    }
    next();
  }
];

// ולידציה עבור לקוחות
export const validateCustomer = [
  body('name').notEmpty().withMessage('שם הוא שדה חובה'),
  body('email').optional().isEmail().withMessage('אימייל לא תקין'),
  
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'נתונים לא תקינים',
        details: errors.array()
      });
    }
    next();
  }
];
