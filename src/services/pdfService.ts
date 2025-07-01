/**
 * שירות PDF - PDF Service
 * 
 * קובץ זה אמור להכיל:
 * - יצירת קבלות PDF מעוצבות
 * - קריאת נתונים מקבצי PDF שהועלו
 * - המרת נתוני PDF לאובייקטים של הוצאות
 * - תמיכה בפונטים עבריים
 * 
 * דוגמה למימוש:
 * import PDFDocument from 'pdfkit';
 * import pdfParse from 'pdf-parse';
 * import fs from 'fs';
 * import path from 'path';
 * import { IIncome, IExpense } from '../types';
 * 
 * class PDFService {
 *   // יצירת קבלה PDF
 *   async generateReceipt(income: IIncome): Promise<Buffer> {
 *     return new Promise((resolve, reject) => {
 *       try {
 *         const doc = new PDFDocument({ 
 *           size: 'A4',
 *           margin: 50,
 *           info: {
 *             Title: `קבלה מספר ${income.receiptNumber}`,
 *             Author: 'מערכת הנהלת חשבונות',
 *             Subject: 'קבלה',
 *             Keywords: 'קבלה, הכנסה, חשבונית'
 *           }
 *         });
 * 
 *         const buffers: Buffer[] = [];
 *         doc.on('data', buffers.push.bind(buffers));
 *         doc.on('end', () => {
 *           const pdfData = Buffer.concat(buffers);
 *           resolve(pdfData);
 *         });
 * 
 *         // כותרת הקבלה
 *         doc.fontSize(20)
 *            .text('קבלה', 50, 50, { align: 'center' });
 * 
 *         // פרטי החברה (להחליף בנתוני החברה האמיתיים)
 *         doc.fontSize(12)
 *            .text('שם החברה: ______', 50, 100)
 *            .text('ח.פ.: ______', 50, 120)
 *            .text('כתובת: ______', 50, 140)
 *            .text('טלפון: ______', 50, 160);
 * 
 *         // מספר קבלה ותאריך
 *         doc.text(`מספר קבלה: ${income.receiptNumber}`, 400, 100)
 *            .text(`תאריך: ${income.date.toLocaleDateString('he-IL')}`, 400, 120);
 * 
 *         // פרטי הלקוח
 *         doc.text('נתקבל מ:', 50, 200)
 *            .text(`${income.customer.name}`, 50, 220);
 * 
 *         if (income.customer.taxId) {
 *           doc.text(`ח.פ./ת.ז.: ${income.customer.taxId}`, 50, 240);
 *         }
 * 
 *         // טבלת סכומים
 *         const tableTop = 300;
 *         doc.text('תיאור', 50, tableTop)
 *            .text('סכום', 300, tableTop)
 *            .text('מע"מ', 400, tableTop)
 *            .text('סה"כ', 500, tableTop);
 * 
 *         // קו הפרדה
 *         doc.moveTo(50, tableTop + 20)
 *            .lineTo(550, tableTop + 20)
 *            .stroke();
 * 
 *         // נתוני התשלום
 *         const itemY = tableTop + 40;
 *         doc.text(income.description || 'תשלום', 50, itemY)
 *            .text(`₪${income.amount.toFixed(2)}`, 300, itemY)
 *            .text(`₪${income.vatAmount.toFixed(2)}`, 400, itemY)
 *            .text(`₪${(income.amount + income.vatAmount).toFixed(2)}`, 500, itemY);
 * 
 *         // אופן התשלום
 *         const paymentMethodText = this.getPaymentMethodText(income.payment.method);
 *         doc.text(`אופן התשלום: ${paymentMethodText}`, 50, itemY + 50);
 * 
 *         // פרטי תשלום נוספים
 *         if (income.payment.details) {
 *           this.addPaymentDetails(doc, income.payment, itemY + 70);
 *         }
 * 
 *         // חתימה
 *         doc.text('חתימה: ________________', 400, 500);
 * 
 *         doc.end();
 *       } catch (error) {
 *         reject(error);
 *       }
 *     });
 *   }
 * 
 *   // קריאת נתונים מקובץ PDF
 *   async extractDataFromPDF(filePath: string): Promise<Partial<IExpense>> {
 *     try {
 *       const dataBuffer = fs.readFileSync(filePath);
 *       const data = await pdfParse(dataBuffer);
 *       
 *       // ניתוח הטקסט לחילוץ נתונים
 *       const extractedData = this.parseExpenseFromText(data.text);
 *       
 *       return extractedData;
 *     } catch (error) {
 *       throw new Error(`שגיאה בקריאת קובץ PDF: ${error.message}`);
 *     }
 *   }
 * 
 *   // ניתוח טקסט לחילוץ נתוני הוצאה
 *   private parseExpenseFromText(text: string): Partial<IExpense> {
 *     const lines = text.split('\n');
 *     const extractedData: Partial<IExpense> = {};
 * 
 *     // חיפוש אחר דפוסים נפוצים בחשבוניות
 *     for (const line of lines) {
 *       // חיפוש תאריך
 *       const dateMatch = line.match(/(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4})/);
 *       if (dateMatch) {
 *         extractedData.date = new Date(dateMatch[1]);
 *       }
 * 
 *       // חיפוש סכום
 *       const amountMatch = line.match(/(\d+[\.,]\d{2})/);
 *       if (amountMatch && !extractedData.amount) {
 *         extractedData.amount = parseFloat(amountMatch[1].replace(',', '.'));
 *       }
 * 
 *       // חיפוש מספר חשבונית/אסמכתא
 *       const refMatch = line.match(/(?:חשבונית|אסמכתא|מספר)[:\s]*(\d+)/i);
 *       if (refMatch) {
 *         extractedData.referenceNumber = refMatch[1];
 *       }
 *     }
 * 
 *     return extractedData;
 *   }
 * 
 *   // המרת קוד אופן תשלום לטקסט בעברית
 *   private getPaymentMethodText(method: string): string {
 *     const methods = {
 *       cash: 'מזומן',
 *       credit: 'כרטיס אשראי',
 *       check: 'צ\'ק',
 *       bank_transfer: 'העברה בנקאית'
 *     };
 *     return methods[method] || method;
 *   }
 * 
 *   // הוספת פרטי תשלום לקבלה
 *   private addPaymentDetails(doc: PDFDocument, payment: any, y: number): void {
 *     if (payment.method === 'credit' && payment.details.lastFourDigits) {
 *       doc.text(`4 ספרות אחרונות: ****${payment.details.lastFourDigits}`, 50, y);
 *       if (payment.details.installments > 1) {
 *         doc.text(`תשלומים: ${payment.details.installments}`, 50, y + 20);
 *       }
 *     }
 * 
 *     if ((payment.method === 'check' || payment.method === 'bank_transfer') && payment.details) {
 *       if (payment.details.checkNumber) {
 *         doc.text(`מספר צ'ק: ${payment.details.checkNumber}`, 50, y);
 *       }
 *       if (payment.details.bankNumber) {
 *         doc.text(`בנק: ${payment.details.bankNumber}`, 50, y + 20);
 *       }
 *       if (payment.details.accountNumber) {
 *         doc.text(`חשבון: ${payment.details.accountNumber}`, 50, y + 40);
 *       }
 *       if (payment.details.dueDate) {
 *         doc.text(`תאריך פירעון: ${payment.details.dueDate.toLocaleDateString('he-IL')}`, 50, y + 60);
 *       }
 *     }
 *   }
 * }
 * 
 * export const pdfService = new PDFService();
 */

// TODO: להוסיף את הקוד לעיל
