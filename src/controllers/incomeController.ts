import { Request, Response } from 'express';
import { Income } from '../models/Income';
import { Customer } from '../models/Customer';
import { pdfService } from '../services/pdfService';
import { ApiResponse } from '../types';

// קבלת כל ההכנסות עם אפשרויות סינון
export const getIncomes = async (req: Request, res: Response) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      startDate, 
      endDate, 
      customerId, 
      paymentMethod 
    } = req.query;

    const filter: any = {};
    
    if (startDate && endDate) {
      filter.date = { 
        $gte: new Date(startDate as string), 
        $lte: new Date(endDate as string) 
      };
    }
    
    if (customerId) filter.customer = customerId;
    if (paymentMethod) filter['payment.method'] = paymentMethod;

    const incomes = await Income.find(filter)
      .populate('customer', 'name email phone')
      .sort({ date: -1 })
      .limit(Number(limit) * 1)
      .skip((Number(page) - 1) * Number(limit));

    const total = await Income.countDocuments(filter);

    const response: ApiResponse<any> = {
      success: true,
      data: {
        incomes,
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
      error: 'שגיאה בקבלת רשימת ההכנסות'
    });
  }
};

// יצירת הכנסה חדשה
export const createIncome = async (req: Request, res: Response) => {
  try {
    const incomeData = req.body;
    
    // יצירת מספר קבלה אוטומטי אם לא סופק
    if (!incomeData.receiptNumber) {
      incomeData.receiptNumber = await Income.generateReceiptNumber();
    }

    const income = new Income(incomeData);
    await income.save();
    
    // אכלוס נתוני הלקוח
    await income.populate('customer', 'name email phone');

    const response: ApiResponse<typeof income> = {
      success: true,
      data: income,
      message: 'ההכנסה נוצרה בהצלחה'
    };

    res.status(201).json(response);
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message || 'שגיאה ביצירת ההכנסה'
    });
  }
};

// קבלת הכנסה ספציפית
export const getIncomeById = async (req: Request, res: Response) => {
  try {
    const income = await Income.findById(req.params.id)
      .populate('customer');

    if (!income) {
      return res.status(404).json({
        success: false,
        error: 'הכנסה לא נמצאה'
      });
    }

    res.json({
      success: true,
      data: income
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'שגיאה בקבלת ההכנסה'
    });
  }
};

// עדכון הכנסה
export const updateIncome = async (req: Request, res: Response) => {
  try {
    const income = await Income.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('customer');

    if (!income) {
      return res.status(404).json({
        success: false,
        error: 'הכנסה לא נמצאה'
      });
    }

    res.json({
      success: true,
      data: income,
      message: 'ההכנסה עודכנה בהצלחה'
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message || 'שגיאה בעדכון ההכנסה'
    });
  }
};

// מחיקת הכנסה
export const deleteIncome = async (req: Request, res: Response) => {
  try {
    const income = await Income.findByIdAndDelete(req.params.id);

    if (!income) {
      return res.status(404).json({
        success: false,
        error: 'הכנסה לא נמצאה'
      });
    }

    res.json({
      success: true,
      message: 'ההכנסה נמחקה בהצלחה'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'שגיאה במחיקת ההכנסה'
    });
  }
};

// יצירת קבלה PDF והורדה
export const generateReceiptPDF = async (req: Request, res: Response) => {
  try {
    const income = await Income.findById(req.params.id)
      .populate('customer');

    if (!income) {
      return res.status(404).json({
        success: false,
        error: 'הכנסה לא נמצאה'
      });
    }

    const pdfBuffer = await pdfService.generateReceipt(income);
    
    // עדכון תאריך הדפסת הקבלה
    income.receiptPrintDate = new Date();
    await income.save();

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="receipt-${income.receiptNumber}.pdf"`);
    res.send(pdfBuffer);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'שגיאה ביצירת קבלה PDF'
    });
  }
};

// ניתוח הכנסות לפי לקוח
export const getIncomesByCustomer = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate } = req.query;
    
    const matchStage: any = {};
    if (startDate && endDate) {
      matchStage.date = {
        $gte: new Date(startDate as string),
        $lte: new Date(endDate as string)
      };
    }

    const incomesByCustomer = await Income.aggregate([
      { $match: matchStage },
      {
        $lookup: {
          from: 'customers',
          localField: 'customer',
          foreignField: '_id',
          as: 'customerInfo'
        }
      },
      { $unwind: '$customerInfo' },
      {
        $group: {
          _id: '$customer',
          customerName: { $first: '$customerInfo.name' },
          totalAmount: { $sum: { $add: ['$amount', '$vatAmount'] } },
          count: { $sum: 1 },
          avgAmount: { $avg: { $add: ['$amount', '$vatAmount'] } }
        }
      },
      { $sort: { totalAmount: -1 } }
    ]);

    res.json({
      success: true,
      data: incomesByCustomer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'שגיאה בניתוח הכנסות לפי לקוח'
    });
  }
};

// ניתוח הכנסות לפי אופן תשלום
export const getIncomesByPaymentMethod = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate } = req.query;
    
    const matchStage: any = {};
    if (startDate && endDate) {
      matchStage.date = {
        $gte: new Date(startDate as string),
        $lte: new Date(endDate as string)
      };
    }

    const incomesByPayment = await Income.aggregate([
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
      data: incomesByPayment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'שגיאה בניתוח הכנסות לפי אופן תשלום'
    });
  }
};

// ניתוח הכנסות לפי תאריך (יומי/שבועי/חודשי)
export const getIncomesByDate = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate, groupBy = 'day' } = req.query;
    
    const matchStage: any = {};
    if (startDate && endDate) {
      matchStage.date = {
        $gte: new Date(startDate as string),
        $lte: new Date(endDate as string)
      };
    }

    let dateFormat: any;
    switch (groupBy) {
      case 'month':
        dateFormat = { year: { $year: '$date' }, month: { $month: '$date' } };
        break;
      case 'week':
        dateFormat = { year: { $year: '$date' }, week: { $week: '$date' } };
        break;
      default: // day
        dateFormat = { 
          year: { $year: '$date' }, 
          month: { $month: '$date' }, 
          day: { $dayOfMonth: '$date' } 
        };
    }

    const incomesByDate = await Income.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: dateFormat,
          totalAmount: { $sum: { $add: ['$amount', '$vatAmount'] } },
          count: { $sum: 1 },
          avgAmount: { $avg: { $add: ['$amount', '$vatAmount'] } }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
    ]);

    res.json({
      success: true,
      data: incomesByDate
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'שגיאה בניתוח הכנסות לפי תאריך'
    });
  }
};
