/**
 * קובץ הגדרות סוגים (Types) עבור TypeScript
 * 
 * קובץ זה אמור להכיל:
 * - אינטרפייסים עבור כל הישויות במערכת
 * - אינומים (Enums) עבור ערכים קבועים
 * - סוגים מותאמים אישית
 * - סוגי תגובות API
 * 
 * דוגמאות למימוש:
 * 
 * // אינומים לסוגי תשלום
 * export enum PaymentMethod {
 *   CASH = 'cash',           // מזומן
 *   CREDIT = 'credit',       // אשראי
 *   CHECK = 'check',         // צ'ק
 *   BANK_TRANSFER = 'bank_transfer'  // העברה בנקאית
 * }
 * 
 * // פרטי תשלום בכרטיס אשראי
 * export interface CreditPaymentDetails {
 *   lastFourDigits: string;  // 4 ספרות אחרונות
 *   installments: number;    // מספר תשלומים
 * }
 * 
 * // פרטי צ'ק
 * export interface CheckPaymentDetails {
 *   checkNumber: string;     // מספר צ'ק
 *   bankNumber: string;      // מספר בנק
 *   accountNumber: string;   // מספר חשבון
 *   dueDate: Date;          // תאריך פירעון
 * }
 * 
 * // אינטרפייס בסיסי לתשלום
 * export interface Payment {
 *   method: PaymentMethod;
 *   amount: number;
 *   details?: CreditPaymentDetails | CheckPaymentDetails;
 * }
 * 
 * // אינטרפייס ללקוח
 * export interface ICustomer {
 *   _id?: string;
 *   name: string;            // שם הלקוח
 *   email?: string;          // אימייל
 *   phone?: string;          // טלפון
 *   address?: string;        // כתובת
 *   taxId?: string;          // ח.פ. או ת.ז.
 *   createdAt?: Date;
 *   updatedAt?: Date;
 * }
 * 
 * // אינטרפייס להכנסה/קבלה
 * export interface IIncome {
 *   _id?: string;
 *   receiptNumber: string;   // מספר קבלה
 *   date: Date;             // תאריך
 *   customer: string;        // מזהה לקוח
 *   amount: number;         // סכום
 *   vatAmount: number;      // סכום מע"מ
 *   payment: Payment;       // פרטי תשלום
 *   description?: string;    // פרטים נוספים
 *   receiptPrintDate?: Date; // תאריך הדפסת קבלה
 *   createdAt?: Date;
 *   updatedAt?: Date;
 * }
 * 
 * // אינטרפייס לקטגוריית הוצאה
 * export interface ICategory {
 *   _id?: string;
 *   name: string;           // שם הקטגוריה
 *   description?: string;   // תיאור
 *   isActive: boolean;      // פעיל/לא פעיל
 * }
 * 
 * // אינטרפייס לספק
 * export interface ISupplier {
 *   _id?: string;
 *   name: string;           // שם הספק
 *   email?: string;
 *   phone?: string;
 *   address?: string;
 *   taxId?: string;         // ח.פ.
 *   createdAt?: Date;
 *   updatedAt?: Date;
 * }
 * 
 * // אינטרפייס להוצאה
 * export interface IExpense {
 *   _id?: string;
 *   referenceNumber: string; // מספר אסמכתא
 *   date: Date;             // תאריך
 *   supplier: string;       // מזהה ספק
 *   category: string;       // מזהה קטגוריה
 *   amount: number;         // סכום
 *   vatAmount: number;      // מע"מ
 *   payment: Payment;       // אופן תשלום
 *   documentPath?: string;  // נתיב לקובץ מצורף
 *   description?: string;   // תיאור
 *   createdAt?: Date;
 *   updatedAt?: Date;
 * }
 * 
 * // סוגי תגובות API
 * export interface ApiResponse<T> {
 *   success: boolean;
 *   data?: T;
 *   message?: string;
 *   error?: string;
 * }
 * 
 * // פרמטרים לדוחות
 * export interface ReportParams {
 *   startDate: Date;
 *   endDate: Date;
 *   customerId?: string;
 *   categoryId?: string;
 *   paymentMethod?: PaymentMethod;
 * }
 */

// TODO: להוסיף את הקוד לעיל
