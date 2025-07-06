import { Request, Response } from 'express';
import { Expense } from '../models/Expense';
import { Supplier } from '../models/Supplier';
import { Category } from '../models/Category';
import { pdfService } from '../services/pdfService';
import { ApiResponse } from '../types';
import multer from 'multer';
import path from 'path';

// הגדרת multer להעלאת קבצים
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/expenses/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('רק קבצי PDF מותרים'));
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  }
});

// קבלת כל ההוצאות עם אפשרויות סינון
export const getExpenses = async (req: Request, res: Response) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      startDate, 
      endDate, 
      supplierId, 
      categoryId,
      paymentMethod 
    } = req.query;

    const filter: any = {};
    
    if (startDate && endDate) {
      filter.date = { 
        $gte: new Date(startDate as string), 
        $lte: new Date(endDate as string) 
      };
    }
    
    if (supplierId) filter.supplier = supplierId;
    if (categoryId) filter.category = categoryId;
    if (paymentMethod) filter['payment.method'] = paymentMethod;

    const expenses = await Expense.find(filter)
      .populate('supplier', 'name email')
      .populate('category', 'name description')
      .sort({ date: -1 })
      .limit(Number(limit) * 1)
      .skip((Number(page) - 1) * Number(limit));

    const total = await Expense.countDocuments(filter);

    const response: ApiResponse<any> = {
      success: true,
      data: {
        expenses,
        pagination: {
          currentPage: Number(page),
          totalPages: Math.ceil(total / Number(limit)),
          totalItems: total,
          itemsPerPage: Number(limit)
        }
      }
    };

    res.json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'שגיאה בקבלת רשימת ההוצאות'
    });
  }
};

// יצירת הוצאה חדשה
export const createExpense = async (req: Request, res: Response) => {
  try {
    const expenseData = req.body;
    
    // יצירת מספר אסמכתא אוטומטי אם לא סופק
    if (!expenseData.referenceNumber) {
      expenseData.referenceNumber = await Expense.generateReferenceNumber();
    }

    const expense = new Expense(expenseData);
    await expense.save();
    
    // אכלוס נתוני הספק והקטגוריה
    await expense.populate([
      { path: 'supplier', select: 'name email phone' },
      { path: 'category', select: 'name description' }
    ]);

    const response: ApiResponse<typeof expense> = {
      success: true,
      data: expense,
      message: 'ההוצאה נוצרה בהצלחה'
    };

    res.status(201).json(response);
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message || 'שגיאה ביצירת ההוצאה'
    });
  }
};

// קבלת הוצאה ספציפית
export const getExpenseById = async (req: Request, res: Response) => {
  try {
    const expense = await Expense.findById(req.params.id)
      .populate('supplier')
      .populate('category');

    if (!expense) {
      return res.status(404).json({
        success: false,
        error: 'הוצאה לא נמצאה'
      });
    }

    res.json({
      success: true,
      data: expense
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'שגיאה בקבלת ההוצאה'
    });
  }
};

// עדכון הוצאה
export const updateExpense = async (req: Request, res: Response) => {
  try {
    const expense = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate(['supplier', 'category']);

    if (!expense) {
      return res.status(404).json({
        success: false,
        error: 'הוצאה לא נמצאה'
      });
    }

    res.json({
      success: true,
      data: expense,
      message: 'ההוצאה עודכנה בהצלחה'
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message || 'שגיאה בעדכון ההוצאה'
    });
  }
};

// מחיקת הוצאה
export const deleteExpense = async (req: Request, res: Response) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        error: 'הוצאה לא נמצאה'
      });
    }

    res.json({
      success: true,
      message: 'ההוצאה נמחקה בהצלחה'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'שגיאה במחיקת ההוצאה'
    });
  }
};

// העלאת קובץ PDF ועיבוד אוטומטי
export const uploadExpenseDocument = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'לא הועלה קובץ'
      });
    }

    // חילוץ נתונים מקובץ PDF
    const extractedData = await pdfService.extractDataFromPDF(req.file.path);
    
    // הוספת נתיב הקובץ לנתונים שחולצו
    extractedData.documentPath = req.file.path;

    res.json({
      success: true,
      data: {
        filePath: req.file.path,
        extractedData: extractedData
      },
      message: 'הקובץ הועלה בהצלחה ונתונים חולצו ממנו'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'שגיאה בהעלאת הקובץ'
    });
  }
};

// יצירת הוצאה מקובץ PDF
export const createExpenseFromPDF = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'לא הועלה קובץ'
      });
    }

    // חילוץ נתונים מקובץ PDF
    const extractedData = await pdfService.extractDataFromPDF(req.file.path);
    
    // שילוב עם נתונים נוספים מהבקשה
    const expenseData = {
      ...extractedData,
      ...req.body,
      documentPath: req.file.path
    };

    // יצירת מספר אסמכתא אוטומטי אם לא סופק
    if (!expenseData.referenceNumber) {
      expenseData.referenceNumber = await Expense.generateReferenceNumber();
    }

    const expense = new Expense(expenseData);
    await expense.save();
    
    await expense.populate(['supplier', 'category']);

    res.status(201).json({
      success: true,
      data: expense,
      message: 'הוצאה נוצרה בהצלחה מקובץ PDF'
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message || 'שגיאה ביצירת הוצאה מקובץ PDF'
    });
  }
};

// ניתוח הוצאות לפי קטגוריה
export const getExpensesByCategory = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate } = req.query;
    
    const matchStage: any = {};
    if (startDate && endDate) {
      matchStage.date = {
        $gte: new Date(startDate as string),
        $lte: new Date(endDate as string)
      };
    }

    const expensesByCategory = await Expense.aggregate([
      { $match: matchStage },
      {
        $lookup: {
          from: 'categories',
          localField: 'category',
          foreignField: '_id',
          as: 'categoryInfo'
        }
      },
      { $unwind: '$categoryInfo' },
      {
        $group: {
          _id: '$category',
          categoryName: { $first: '$categoryInfo.name' },
          totalAmount: { $sum: { $add: ['$amount', '$vatAmount'] } },
          count: { $sum: 1 },
          avgAmount: { $avg: { $add: ['$amount', '$vatAmount'] } }
        }
      },
      { $sort: { totalAmount: -1 } }
    ]);

    res.json({
      success: true,
      data: expensesByCategory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'שגיאה בניתוח הוצאות לפי קטגוריה'
    });
  }
};

// ניתוח הוצאות לפי אופן תשלום
export const getExpensesByPaymentMethod = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate } = req.query;
    
    const matchStage: any = {};
    if (startDate && endDate) {
      matchStage.date = {
        $gte: new Date(startDate as string),
        $lte: new Date(endDate as string)
      };
    }

    const expensesByPayment = await Expense.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: '$payment.method',
          totalAmount: { $sum: { $add: ['$amount', '$vatAmount'] } },
          count: { $sum: 1 },
          avgAmount: { $avg: { $add: ['$amount', '$vatAmount'] } }
        }
      },
      { $sort: { totalAmount: -1 } }
    ]);

    res.json({
      success: true,
      data: expensesByPayment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'שגיאה בניתוח הוצאות לפי אופן תשלום'
    });
  }
};

// Middleware להעלאת קובץ
export const uploadMiddleware = upload.single('document');
