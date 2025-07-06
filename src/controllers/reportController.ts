import { Request, Response } from 'express';
import { Income } from '../models/Income';
import { Expense } from '../models/Expense';
import { ApiResponse } from '../types';

// דוח הכנסות מול הוצאות לפי תאריכים
export const getIncomeVsExpenseReport = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        error: 'תאריך התחלה וסיום הם שדות חובה'
      });
    }

    const dateFilter = {
      date: {
        $gte: new Date(startDate as string),
        $lte: new Date(endDate as string)
      }
    };

    // חישוב סך הכנסות
    const incomeAggregation = await Income.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: null,
          totalIncome: { $sum: { $add: ['$amount', '$vatAmount'] } },
          totalVatIncome: { $sum: '$vatAmount' },
          count: { $sum: 1 }
        }
      }
    ]);

    // חישוב סך הוצאות
    const expenseAggregation = await Expense.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: null,
          totalExpense: { $sum: { $add: ['$amount', '$vatAmount'] } },
          totalVatExpense: { $sum: '$vatAmount' },
          count: { $sum: 1 }
        }
      }
    ]);

    const incomeData = incomeAggregation[0] || { totalIncome: 0, totalVatIncome: 0, count: 0 };
    const expenseData = expenseAggregation[0] || { totalExpense: 0, totalVatExpense: 0, count: 0 };

    const profit = incomeData.totalIncome - expenseData.totalExpense;
    const profitMargin = incomeData.totalIncome > 0 ? (profit / incomeData.totalIncome) * 100 : 0;

    const report = {
      period: {
        startDate: new Date(startDate as string),
        endDate: new Date(endDate as string)
      },
      income: {
        total: incomeData.totalIncome,
        totalVat: incomeData.totalVatIncome,
        count: incomeData.count,
        average: incomeData.count > 0 ? incomeData.totalIncome / incomeData.count : 0
      },
      expense: {
        total: expenseData.totalExpense,
        totalVat: expenseData.totalVatExpense,
        count: expenseData.count,
        average: expenseData.count > 0 ? expenseData.totalExpense / expenseData.count : 0
      },
      summary: {
        profit: profit,
        profitMargin: profitMargin,
        totalTransactions: incomeData.count + expenseData.count
      }
    };

    res.json({
      success: true,
      data: report
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'שגיאה ביצירת דוח הכנסות מול הוצאות'
    });
  }
};

// דוח ניתוח הכנסות מפורט
export const getDetailedIncomeReport = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate, groupBy = 'month' } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        error: 'תאריך התחלה וסיום הם שדות חובה'
      });
    }

    const dateFilter = {
      date: {
        $gte: new Date(startDate as string),
        $lte: new Date(endDate as string)
      }
    };

    // ניתוח לפי לקוח
    const incomeByCustomer = await Income.aggregate([
      { $match: dateFilter },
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
          count: { $sum: 1 }
        }
      },
      { $sort: { totalAmount: -1 } },
      { $limit: 10 }
    ]);

    // ניתוח לפי אופן תשלום
    const incomeByPayment = await Income.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: '$payment.method',
          totalAmount: { $sum: { $add: ['$amount', '$vatAmount'] } },
          count: { $sum: 1 }
        }
      },
      { $sort: { totalAmount: -1 } }
    ]);

    // ניתוח לפי תאריך
    let dateFormat: any;
    switch (groupBy) {
      case 'day':
        dateFormat = { 
          year: { $year: '$date' }, 
          month: { $month: '$date' }, 
          day: { $dayOfMonth: '$date' } 
        };
        break;
      case 'week':
        dateFormat = { year: { $year: '$date' }, week: { $week: '$date' } };
        break;
      case 'month':
      default:
        dateFormat = { year: { $year: '$date' }, month: { $month: '$date' } };
    }

    const incomeByDate = await Income.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: dateFormat,
          totalAmount: { $sum: { $add: ['$amount', '$vatAmount'] } },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
    ]);

    const report = {
      period: {
        startDate: new Date(startDate as string),
        endDate: new Date(endDate as string)
      },
      byCustomer: incomeByCustomer,
      byPaymentMethod: incomeByPayment,
      byDate: incomeByDate
    };

    res.json({
      success: true,
      data: report
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'שגיאה ביצירת דוח ניתוח הכנסות'
    });
  }
};

// דוח ניתוח הוצאות מפורט
export const getDetailedExpenseReport = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate, groupBy = 'month' } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        error: 'תאריך התחלה וסיום הם שדות חובה'
      });
    }

    const dateFilter = {
      date: {
        $gte: new Date(startDate as string),
        $lte: new Date(endDate as string)
      }
    };

    // ניתוח לפי קטגוריה
    const expenseByCategory = await Expense.aggregate([
      { $match: dateFilter },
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
          count: { $sum: 1 }
        }
      },
      { $sort: { totalAmount: -1 } }
    ]);

    // ניתוח לפי ספק
    const expenseBySupplier = await Expense.aggregate([
      { $match: dateFilter },
      {
        $lookup: {
          from: 'suppliers',
          localField: 'supplier',
          foreignField: '_id',
          as: 'supplierInfo'
        }
      },
      { $unwind: '$supplierInfo' },
      {
        $group: {
          _id: '$supplier',
          supplierName: { $first: '$supplierInfo.name' },
          totalAmount: { $sum: { $add: ['$amount', '$vatAmount'] } },
          count: { $sum: 1 }
        }
      },
      { $sort: { totalAmount: -1 } },
      { $limit: 10 }
    ]);

    // ניתוח לפי אופן תשלום
    const expenseByPayment = await Expense.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: '$payment.method',
          totalAmount: { $sum: { $add: ['$amount', '$vatAmount'] } },
          count: { $sum: 1 }
        }
      },
      { $sort: { totalAmount: -1 } }
    ]);

    // ניתוח לפי תאריך
    let dateFormat: any;
    switch (groupBy) {
      case 'day':
        dateFormat = { 
          year: { $year: '$date' }, 
          month: { $month: '$date' }, 
          day: { $dayOfMonth: '$date' } 
        };
        break;
      case 'week':
        dateFormat = { year: { $year: '$date' }, week: { $week: '$date' } };
        break;
      case 'month':
      default:
        dateFormat = { year: { $year: '$date' }, month: { $month: '$date' } };
    }

    const expenseByDate = await Expense.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: dateFormat,
          totalAmount: { $sum: { $add: ['$amount', '$vatAmount'] } },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
    ]);

    const report = {
      period: {
        startDate: new Date(startDate as string),
        endDate: new Date(endDate as string)
      },
      byCategory: expenseByCategory,
      bySupplier: expenseBySupplier,
      byPaymentMethod: expenseByPayment,
      byDate: expenseByDate
    };

    res.json({
      success: true,
      data: report
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'שגיאה ביצירת דוח ניתוח הוצאות'
    });
  }
};

// דוח תזרים מזומנים
export const getCashFlowReport = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate, groupBy = 'month' } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        error: 'תאריך התחלה וסיום הם שדות חובה'
      });
    }

    const dateFilter = {
      date: {
        $gte: new Date(startDate as string),
        $lte: new Date(endDate as string)
      }
    };

    let dateFormat: any;
    switch (groupBy) {
      case 'day':
        dateFormat = { 
          year: { $year: '$date' }, 
          month: { $month: '$date' }, 
          day: { $dayOfMonth: '$date' } 
        };
        break;
      case 'week':
        dateFormat = { year: { $year: '$date' }, week: { $week: '$date' } };
        break;
      case 'month':
      default:
        dateFormat = { year: { $year: '$date' }, month: { $month: '$date' } };
    }

    // תזרים הכנסות
    const incomeFlow = await Income.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: dateFormat,
          totalIncome: { $sum: { $add: ['$amount', '$vatAmount'] } },
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          date: '$_id',
          amount: '$totalIncome',
          count: '$count',
          type: 'income'
        }
      }
    ]);

    // תזרים הוצאות
    const expenseFlow = await Expense.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: dateFormat,
          totalExpense: { $sum: { $add: ['$amount', '$vatAmount'] } },
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          date: '$_id',
          amount: { $multiply: ['$totalExpense', -1] }, // הוצאות כמספרים שליליים
          count: '$count',
          type: 'expense'
        }
      }
    ]);

    // שילוב ומיון
    const cashFlow = [...incomeFlow, ...expenseFlow].sort((a, b) => {
      if (a.date.year !== b.date.year) return a.date.year - b.date.year;
      if (a.date.month !== b.date.month) return (a.date.month || 0) - (b.date.month || 0);
      return (a.date.day || 0) - (b.date.day || 0);
    });

    // חישוב יתרה מצטברת
    let cumulativeBalance = 0;
    const cashFlowWithBalance = cashFlow.map(item => {
      cumulativeBalance += item.amount;
      return {
        ...item,
        cumulativeBalance
      };
    });

    res.json({
      success: true,
      data: {
        period: {
          startDate: new Date(startDate as string),
          endDate: new Date(endDate as string)
        },
        cashFlow: cashFlowWithBalance,
        summary: {
          finalBalance: cumulativeBalance
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'שגיאה ביצירת דוח תזרים מזומנים'
    });
  }
};

// דוח סיכום כללי
export const getGeneralSummaryReport = async (req: Request, res: Response) => {
  try {
    const { year } = req.query;
    const currentYear = year ? parseInt(year as string) : new Date().getFullYear();

    const yearStart = new Date(currentYear, 0, 1);
    const yearEnd = new Date(currentYear, 11, 31);

    const dateFilter = {
      date: { $gte: yearStart, $lte: yearEnd }
    };

    // סיכום שנתי
    const [incomeStats, expenseStats, topCustomers, topCategories] = await Promise.all([
      // סטטיסטיקות הכנסות
      Income.aggregate([
        { $match: dateFilter },
        {
          $group: {
            _id: null,
            total: { $sum: { $add: ['$amount', '$vatAmount'] } },
            count: { $sum: 1 },
            avgAmount: { $avg: { $add: ['$amount', '$vatAmount'] } }
          }
        }
      ]),

      // סטטיסטיקות הוצאות
      Expense.aggregate([
        { $match: dateFilter },
        {
          $group: {
            _id: null,
            total: { $sum: { $add: ['$amount', '$vatAmount'] } },
            count: { $sum: 1 },
            avgAmount: { $avg: { $add: ['$amount', '$vatAmount'] } }
          }
        }
      ]),

      // לקוחות מובילים
      Income.aggregate([
        { $match: dateFilter },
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
            name: { $first: '$customerInfo.name' },
            total: { $sum: { $add: ['$amount', '$vatAmount'] } },
            count: { $sum: 1 }
          }
        },
        { $sort: { total: -1 } },
        { $limit: 5 }
      ]),

      // קטגוריות הוצאות מובילות
      Expense.aggregate([
        { $match: dateFilter },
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
            name: { $first: '$categoryInfo.name' },
            total: { $sum: { $add: ['$amount', '$vatAmount'] } },
            count: { $sum: 1 }
          }
        },
        { $sort: { total: -1 } },
        { $limit: 5 }
      ])
    ]);

    const incomeData = incomeStats[0] || { total: 0, count: 0, avgAmount: 0 };
    const expenseData = expenseStats[0] || { total: 0, count: 0, avgAmount: 0 };

    const report = {
      year: currentYear,
      income: incomeData,
      expense: expenseData,
      profit: incomeData.total - expenseData.total,
      topCustomers,
      topExpenseCategories: topCategories,
      totalTransactions: incomeData.count + expenseData.count
    };

    res.json({
      success: true,
      data: report
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'שגיאה ביצירת דוח סיכום כללי'
    });
  }
};
