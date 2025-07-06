import mongoose, { Document, Schema, Model } from 'mongoose';

// הגדרת ממשק עבור מודל ההכנסה
export interface IIncome extends Document {
  receiptNumber: string;
  date: Date;
  customer: mongoose.Types.ObjectId;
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
      lastFourDigits?: string;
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
  receiptPrintDate?: Date;
  notes?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// הגדרת ממשק למתודות סטטיות
export interface IIncomeModel extends Model<IIncome> {
  generateReceiptNumber(): Promise<string>;
}

// סכמה עבור מודל ההכנסה
const IncomeSchema: Schema = new Schema({
  receiptNumber: {
    type: String,
    required: [true, 'מספר קבלה הוא שדה חובה'],
    unique: true,
    trim: true
  },
  date: {
    type: Date,
    required: [true, 'תאריך ההכנסה הוא שדה חובה'],
    default: Date.now
  },
  customer: {
    type: Schema.Types.ObjectId,
    ref: 'Customer',
    required: [true, 'לקוח הוא שדה חובה']
  },
  description: {
    type: String,
    required: [true, 'תיאור ההכנסה הוא שדה חובה'],
    trim: true,
    maxlength: [200, 'תיאור ההכנסה לא יכול להיות ארוך מ-200 תווים']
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
  receiptPrintDate: {
    type: Date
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
IncomeSchema.index({ receiptNumber: 1 });
IncomeSchema.index({ date: -1 });
IncomeSchema.index({ customer: 1 });
IncomeSchema.index({ 'payment.method': 1 });

// חישוב הסכום הכולל לפני שמירה
IncomeSchema.pre('save', function(next) {
  this.totalAmount = this.amount + this.vatAmount;
  next();
});

// יצירת מספר קבלה אוטומטי
IncomeSchema.statics.generateReceiptNumber = async function(): Promise<string> {
  const currentYear = new Date().getFullYear();
  const prefix = `RCP${currentYear}`;
  
  // מציאת הקבלה האחרונה של השנה
  const lastReceipt = await this.findOne({
    receiptNumber: { $regex: `^${prefix}` }
  }).sort({ receiptNumber: -1 });

  let nextNumber = 1;
  if (lastReceipt) {
    const lastNumber = parseInt(lastReceipt.receiptNumber.substr(prefix.length));
    nextNumber = lastNumber + 1;
  }

  return `${prefix}${nextNumber.toString().padStart(4, '0')}`;
};

// מתודות של המודל
IncomeSchema.methods.getFormattedAmount = function(): string {
  return `₪${this.totalAmount.toFixed(2)}`;
};

IncomeSchema.methods.getPaymentMethodHebrew = function(): string {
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
export const Income = mongoose.model<IIncome, IIncomeModel>('Income', IncomeSchema);
