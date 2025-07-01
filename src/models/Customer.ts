/**
 * מודל לקוח - Customer Model
 * 
 * קובץ זה אמור להכיל:
 * - הגדרת סכמה (Schema) עבור לקוח במונגו
 * - בדיקות תקינות (Validations)
 * - אינדקסים לחיפוש מהיר
 * - מתודות עזר (Instance Methods)
 * - מתודות סטטיות (Static Methods)
 * 
 * דוגמה למימוש:
 * import mongoose, { Document, Schema } from 'mongoose';
 * import { ICustomer } from '../types';
 * 
 * // הרחבת האינטרפייס עבור Mongoose
 * export interface ICustomerDocument extends ICustomer, Document {}
 * 
 * // הגדרת הסכמה
 * const CustomerSchema = new Schema<ICustomerDocument>({
 *   name: {
 *     type: String,
 *     required: [true, 'שם הלקוח הוא שדה חובה'],
 *     trim: true,
 *     maxlength: [100, 'שם הלקוח לא יכול להיות ארוך מ-100 תווים']
 *   },
 *   email: {
 *     type: String,
 *     unique: true,
 *     sparse: true, // מאפשר ערכים ריקים ייחודיים
 *     lowercase: true,
 *     validate: {
 *       validator: function(email: string) {
 *         return /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email);
 *       },
 *       message: 'כתובת אימייל לא תקינה'
 *     }
 *   },
 *   phone: {
 *     type: String,
 *     validate: {
 *       validator: function(phone: string) {
 *         return /^[\d\-\+\(\)\s]+$/.test(phone);
 *       },
 *       message: 'מספר טלפון לא תקין'
 *     }
 *   },
 *   address: String,
 *   taxId: {
 *     type: String,
 *     validate: {
 *       validator: function(taxId: string) {
 *         // בדיקת תקינות ח.פ. או ת.ז. ישראלית
 *         return /^\d{9}$/.test(taxId);
 *       },
 *       message: 'מספר ח.פ./ת.ז. חייב להכיל 9 ספרות'
 *     }
 *   }
 * }, {
 *   timestamps: true, // יוסיף createdAt ו-updatedAt אוטומטית
 *   versionKey: false
 * });
 * 
 * // אינדקסים לחיפוש מהיר
 * CustomerSchema.index({ name: 'text', email: 'text' });
 * CustomerSchema.index({ taxId: 1 }, { unique: true, sparse: true });
 * 
 * // מתודת עזר למציאת לקוח לפי שם או אימייל
 * CustomerSchema.statics.findByNameOrEmail = function(searchTerm: string) {
 *   return this.find({
 *     $or: [
 *       { name: { $regex: searchTerm, $options: 'i' } },
 *       { email: { $regex: searchTerm, $options: 'i' } }
 *     ]
 *   });
 * };
 * 
 * // מתודת אינסטנס לקבלת שם מלא עם פרטים
 * CustomerSchema.methods.getDisplayName = function() {
 *   return this.taxId ? `${this.name} (${this.taxId})` : this.name;
 * };
 * 
 * export const Customer = mongoose.model<ICustomerDocument>('Customer', CustomerSchema);
 */

// TODO: להוסיף את הקוד לעיל
