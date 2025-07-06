import mongoose, { Document, Schema, Model } from 'mongoose';

// הגדרת ממשק עבור מודל ההוצאה
export interface IExpense extends Document {
  referenceNumber: string;
  date: Date;
  supplier: mongoose.Types.ObjectId;
  category: mongoose.Types.ObjectId;
  description: string;
  amount: number;
  vatAmount: number;
  totalAmount: number;
  payment: {
    method: 'cash' | 'check' | 'credit' | 'bank_transfer' | 'other';
    reference?: string;
    date?: Date;
    // פרטים ספציפיים לכל סוג תשלום
    creditCard?: {
      lastFourDigits: string;
      installments?: number;
    };
    check?: {
      number?: string;
      bankNumber?: string;
      accountNumber?: string;
      dueDate?: Date;
    };
    bankTransfer?: {
      bankNumber?: string;
      accountNumber?: string;
      reference?: string;
    };
  };
  documentPath?: string; // נתיב לקובץ PDF
  notes?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// הגדרת ממשק למתודות סטטיות
export interface IExpenseModel extends Model<IExpense> {
  generateReferenceNumber(): Promise<string>;
}

// סכמה עבור מודל ההוצאה
const ExpenseSchema: Schema = new Schema({
  referenceNumber: {
    type: String,
    required: [true, 'מספר אסמכתא הוא שדה חובה'],
    unique: true,
    trim: true
  },
  date: {
    type: Date,
    required: [true, 'תאריך ההוצאה הוא שדה חובה'],
    default: Date.now
  },
  supplier: {
    type: Schema.Types.ObjectId,
    ref: 'Supplier',
    required: [true, 'ספק הוא שדה חובה']
  },
  category: {
    type: Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'קטגוריה היא שדה חובה']
  },
  description: {
    type: String,
    required: [true, 'תיאור ההוצאה הוא שדה חובה'],
    trim: true,
    maxlength: [200, 'תיאור ההוצאה לא יכול להיות ארוך מ-200 תווים']
  },
  amount: {
    type: Number,
    required: [true, 'סכום הוא שדה חובה'],
    min: [0, 'סכום לא יכול להיות שלילי']
  },
  vatAmount: {
    type: Number,
    default: 0,
    min: [0, 'סכום מע"מ לא יכול להיות שלילי']
  },
  totalAmount: {
    type: Number,
    required: true
  },
  payment: {
    method: {
      type: String,
      enum: ['cash', 'check', 'credit', 'bank_transfer', 'other'],
      required: [true, 'אופן התשלום הוא שדה חובה'],
      default: 'cash'
    },
    reference: {
      type: String,
      trim: true
    },
    date: {
      type: Date
    },
    // פרטים ספציפיים לכל סוג תשלום
    creditCard: {
      lastFourDigits: { type: String, match: /^\d{4}$/ },
      installments: { type: Number, min: 1, max: 36 }
    },
    check: {
      number: { type: String, trim: true },
      bankNumber: { type: String, trim: true },
      accountNumber: { type: String, trim: true },
      dueDate: { type: Date }
    },
    bankTransfer: {
      bankNumber: { type: String, trim: true },
      accountNumber: { type: String, trim: true },
      reference: { type: String, trim: true }
    }
  },
  documentPath: {
    type: String,
    trim: true
  },
  notes: {
    type: String,
    trim: true,
    maxlength: [500, 'הערות לא יכולות להיות ארוכות מ-500 תווים']
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// אינדקסים לחיפוש מהיר
ExpenseSchema.index({ referenceNumber: 1 });
ExpenseSchema.index({ date: -1 });
ExpenseSchema.index({ supplier: 1 });
ExpenseSchema.index({ category: 1 });
ExpenseSchema.index({ 'payment.method': 1 });

// חישוב הסכום הכולל לפני שמירה
ExpenseSchema.pre('save', function(next) {
  this.totalAmount = this.amount + this.vatAmount;
  next();
});

// יצירת מספר אסמכתא אוטומטי
ExpenseSchema.statics.generateReferenceNumber = async function(): Promise<string> {
  const currentYear = new Date().getFullYear();
  const prefix = `EXP${currentYear}`;
  
  // מציאת ההוצאה האחרונה של השנה
  const lastExpense = await this.findOne({
    referenceNumber: { $regex: `^${prefix}` }
  }).sort({ referenceNumber: -1 });

  let nextNumber = 1;
  if (lastExpense) {
    const lastNumber = parseInt(lastExpense.referenceNumber.substr(prefix.length));
    nextNumber = lastNumber + 1;
  }

  return `${prefix}${nextNumber.toString().padStart(4, '0')}`;
};

// מתודות של המודל
ExpenseSchema.methods.getFormattedAmount = function(): string {
  return `₪${this.totalAmount.toFixed(2)}`;
};

ExpenseSchema.methods.getPaymentMethodHebrew = function(): string {
  const methods: { [key: string]: string } = {
    'cash': 'מזומן',
    'check': 'המחאה',
    'credit': 'כרטיס אשראי',
    'bank_transfer': 'העברה בנקאית',
    'other': 'אחר'
  };
  return methods[this.payment.method] || 'לא מוגדר';
};

// יצירת ויצוא המודל
export const Expense = mongoose.model<IExpense, IExpenseModel>('Expense', ExpenseSchema);
