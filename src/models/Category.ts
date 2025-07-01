/**
 * מודל קטגוריות הוצאות - Category Model
 * 
 * קובץ זה אמור להכיל:
 * - הגדרת סכמה עבור קטגוריות הוצאות
 * - קטגוריות מוגדרות מראש (משכורת, ריהוט, נקיון, קופה קטנה, תחזוקה)
 * - אפשרות להוסיף קטגוריות מותאמות אישית
 * - ניהול סטטוס פעיל/לא פעיל
 * 
 * דוגמה למימוש:
 * import mongoose, { Document, Schema } from 'mongoose';
 * import { ICategory } from '../types';
 * 
 * export interface ICategoryDocument extends ICategory, Document {}
 * 
 * const CategorySchema = new Schema<ICategoryDocument>({
 *   name: {
 *     type: String,
 *     required: [true, 'שם הקטגוריה הוא שדה חובה'],
 *     unique: true,
 *     trim: true,
 *     maxlength: [50, 'שם הקטגוריה לא יכול להיות ארוך מ-50 תווים']
 *   },
 *   description: {
 *     type: String,
 *     maxlength: [200, 'התיאור לא יכול להיות ארוך מ-200 תווים']
 *   },
 *   isActive: {
 *     type: Boolean,
 *     default: true
 *   },
 *   isDefault: {
 *     type: Boolean,
 *     default: false // מסמן קטגוריות שמגיעות עם המערכת
 *   },
 *   color: {
 *     type: String,
 *     default: '#6366f1', // צבע להצגה בגרפים
 *     validate: {
 *       validator: function(color: string) {
 *         return /^#[0-9A-F]{6}$/i.test(color);
 *       },
 *       message: 'צבע חייב להיות בפורמט hex (#RRGGBB)'
 *     }
 *   }
 * }, {
 *   timestamps: true,
 *   versionKey: false
 * });
 * 
 * // אינדקסים
 * CategorySchema.index({ name: 1 }, { unique: true });
 * CategorySchema.index({ isActive: 1 });
 * 
 * // מתודה לקבלת קטגוריות פעילות בלבד
 * CategorySchema.statics.getActiveCategories = function() {
 *   return this.find({ isActive: true }).sort({ name: 1 });
 * };
 * 
 * // מתודה ליצירת קטגוריות ברירת מחדל
 * CategorySchema.statics.createDefaultCategories = async function() {
 *   const defaultCategories = [
 *     { name: 'משכורת', description: 'תשלומי משכורות לעובדים', color: '#ef4444', isDefault: true },
 *     { name: 'ריהוט וציוד', description: 'רכישת ריהוט וציוד למשרד', color: '#f97316', isDefault: true },
 *     { name: 'נקיון', description: 'שירותי נקיון ותחזוקה', color: '#22c55e', isDefault: true },
 *     { name: 'קופה קטנה', description: 'הוצאות קטנות ושונות', color: '#a855f7', isDefault: true },
 *     { name: 'תחזוקה', description: 'תחזוקת ציוד ומבנה', color: '#06b6d4', isDefault: true },
 *     { name: 'שכר דירה', description: 'תשלומי שכר דירה', color: '#84cc16', isDefault: true },
 *     { name: 'חשמל ומים', description: 'תשלומי חשמל, מים וגז', color: '#eab308', isDefault: true },
 *     { name: 'תקשורת', description: 'טלפון, אינטרנט ודואר', color: '#ec4899', isDefault: true },
 *     { name: 'ביטוח', description: 'פוליסות ביטוח שונות', color: '#8b5cf6', isDefault: true },
 *     { name: 'רכב', description: 'הוצאות רכב - דלק, ביטוח, תחזוקה', color: '#f59e0b', isDefault: true }
 *   ];
 * 
 *   for (const category of defaultCategories) {
 *     await this.findOneAndUpdate(
 *       { name: category.name },
 *       category,
 *       { upsert: true, new: true }
 *     );
 *   }
 * };
 * 
 * // מניעת מחיקת קטגוריות ברירת מחדל
 * CategorySchema.pre('remove', function() {
 *   if (this.isDefault) {
 *     throw new Error('לא ניתן למחוק קטגוריית ברירת מחדל');
 *   }
 * });
 * 
 * export const Category = mongoose.model<ICategoryDocument>('Category', CategorySchema);
 */

// TODO: להוסיף את הקוד לעיל
