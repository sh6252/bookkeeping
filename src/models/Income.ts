/**
 * מודל הכנסה/קבלה - Income Model
 * 
 * קובץ זה אמור להכיל:
 * - הגדרת סכמה עבור הכנסות וקבלות
 * - תמיכה בסוגי תשלום שונים (מזומן, אשראי, צ'ק, העברה)
 * - חישוב מע"מ אוטומטי
 * - יצירת מספרי קבלה ייחודיים
 * - קישור ללקוחות
 * 
 * דוגמה למימוש:
 * import mongoose, { Document, Schema } from 'mongoose';
 * import { IIncome, PaymentMethod } from '../types';
 * 
 * export interface IIncomeDocument extends IIncome, Document {}
 * 
 * // תת-סכמה לפרטי תשלום
 * const PaymentDetailsSchema = new Schema({
 *   // עבור כרטיס אשראי
 *   lastFourDigits: String,
 *   installments: { type: Number, min: 1 },
 *   
 *   // עבור צ'ק והעברה בנקאית
 *   checkNumber: String,
 *   bankNumber: String,
 *   accountNumber: String,
 *   dueDate: Date
 * }, { _id: false });
 * 
 * const PaymentSchema = new Schema({
 *   method: {
 *     type: String,
 *     enum: Object.values(PaymentMethod),
 *     required: [true, 'אופן התשלום הוא שדה חובה']
 *   },
 *   amount: {
 *     type: Number,
 *     required: [true, 'סכום התשלום הוא שדה חובה'],
 *     min: [0, 'סכום התשלום חייב להיות חיובי']
 *   },
 *   details: PaymentDetailsSchema
 * }, { _id: false });
 * 
 * const IncomeSchema = new Schema<IIncomeDocument>({
 *   receiptNumber: {
 *     type: String,
 *     required: [true, 'מספר קבלה הוא שדה חובה'],
 *     unique: true,
 *     validate: {
 *       validator: function(receiptNumber: string) {
 *         return /^\d{6,}$/.test(receiptNumber);
 *       },
 *       message: 'מספר קבלה חייב להכיל לפחות 6 ספרות'
 *     }
 *   },
 *   date: {
 *     type: Date,
 *     required: [true, 'תאריך הוא שדה חובה'],
 *     default: Date.now
 *   },
 *   customer: {
 *     type: Schema.Types.ObjectId,
 *     ref: 'Customer',
 *     required: [true, 'לקוח הוא שדה חובה']
 *   },
 *   amount: {
 *     type: Number,
 *     required: [true, 'סכום הוא שדה חובה'],
 *     min: [0, 'הסכום חייב להיות חיובי']
 *   },
 *   vatAmount: {
 *     type: Number,
 *     default: 0,
 *     min: [0, 'סכום המע"מ חייב להיות חיובי']
 *   },
 *   payment: {
 *     type: PaymentSchema,
 *     required: [true, 'פרטי התשלום הם שדה חובה']
 *   },
 *   description: {
 *     type: String,
 *     maxlength: [500, 'התיאור לא יכול להיות ארוך מ-500 תווים']
 *   },
 *   receiptPrintDate: Date
 * }, {
 *   timestamps: true,
 *   versionKey: false
 * });
 * 
 * // אינדקסים
 * IncomeSchema.index({ receiptNumber: 1 }, { unique: true });
 * IncomeSchema.index({ date: -1 });
 * IncomeSchema.index({ customer: 1 });
 * IncomeSchema.index({ 'payment.method': 1 });
 * 
 * // חישוב סכום כולל כולל מע"מ
 * IncomeSchema.virtual('totalAmount').get(function() {
 *   return this.amount + this.vatAmount;
 * });
 * 
 * // מתודה ליצירת מספר קבלה חדש
 * IncomeSchema.statics.generateReceiptNumber = async function() {
 *   const lastIncome = await this.findOne({}, {}, { sort: { receiptNumber: -1 } });
 *   const lastNumber = lastIncome ? parseInt(lastIncome.receiptNumber) : 100000;
 *   return (lastNumber + 1).toString();
 * };
 * 
 * // בדיקה שסכום התשלום תואם לסכום הכולל
 * IncomeSchema.pre('save', function() {
 *   const totalAmount = this.amount + this.vatAmount;
 *   if (Math.abs(this.payment.amount - totalAmount) > 0.01) {
 *     throw new Error('סכום התשלום חייב להיות שווה לסכום הכולל כולל מע"מ');
 *   }
 * });
 * 
 * export const Income = mongoose.model<IIncomeDocument>('Income', IncomeSchema);
 */

// TODO: להוסיף את הקוד לעיל
