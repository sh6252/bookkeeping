import mongoose, { Document, Schema } from 'mongoose';

// הגדרת ממשק עבור מודל הקטגוריה
export interface ICategory extends Document {
  name: string;
  description?: string;
  color?: string; // קוד צבע להצגה בממשק
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// סכמה עבור מודל הקטגוריה
const CategorySchema: Schema = new Schema({
  name: {
    type: String,
    required: [true, 'שם הקטגוריה הוא שדה חובה'],
    trim: true,
    maxlength: [50, 'שם הקטגוריה לא יכול להיות ארוך מ-50 תווים'],
    unique: true
  },
  description: {
    type: String,
    trim: true,
    maxlength: [200, 'תיאור הקטגוריה לא יכול להיות ארוך מ-200 תווים']
  },
  color: {
    type: String,
    trim: true,
    match: [/^#[0-9A-F]{6}$/i, 'נא להזין קוד צבע תקין (הקס)'],
    default: '#007bff'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// אינדקסים לחיפוש מהיר
CategorySchema.index({ name: 1 });
CategorySchema.index({ isActive: 1 });

// מתודות של המודל
CategorySchema.methods.getDisplayName = function(): string {
  return this.description ? `${this.name} - ${this.description}` : this.name;
};

// יצירת ויצוא המודל
export const Category = mongoose.model<ICategory>('Category', CategorySchema);
