import mongoose, { Document, Schema } from 'mongoose';

// הגדרת ממשק עבור מודל הספק
export interface ISupplier extends Document {
  name: string;
  email?: string;
  phone?: string;
  address?: {
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
  businessId?: string; // מספר עסק
  vatNumber?: string; // מספר עוסק מורשה
  contactPerson?: string; // איש קשר
  notes?: string; // הערות
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// סכמה עבור מודל הספק
const SupplierSchema: Schema = new Schema({
  name: {
    type: String,
    required: [true, 'שם הספק הוא שדה חובה'],
    trim: true,
    maxlength: [100, 'שם הספק לא יכול להיות ארוך מ-100 תווים']
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'נא להזין כתובת אימייל תקינה']
  },
  phone: {
    type: String,
    trim: true,
    match: [/^[0-9\-\+\s\(\)]+$/, 'נא להזין מספר טלפון תקין']
  },
  address: {
    street: { type: String, trim: true },
    city: { type: String, trim: true },
    postalCode: { type: String, trim: true },
    country: { type: String, trim: true, default: 'ישראל' }
  },
  businessId: {
    type: String,
    trim: true,
    sparse: true,
    unique: true
  },
  vatNumber: {
    type: String,
    trim: true,
    sparse: true,
    unique: true
  },
  contactPerson: {
    type: String,
    trim: true,
    maxlength: [100, 'שם איש הקשר לא יכול להיות ארוך מ-100 תווים']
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
SupplierSchema.index({ name: 1 });
SupplierSchema.index({ email: 1 });
SupplierSchema.index({ businessId: 1 });
SupplierSchema.index({ vatNumber: 1 });

// מתודות של המודל
SupplierSchema.methods.getFullAddress = function(): string {
  const addr = this.address;
  if (!addr) return '';
  return `${addr.street}, ${addr.city}, ${addr.postalCode}, ${addr.country}`;
};

// יצירת ויצוא המודל
export const Supplier = mongoose.model<ISupplier>('Supplier', SupplierSchema);
