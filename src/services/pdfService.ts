import fs from 'fs';
import path from 'path';
import { IIncome } from '../models/Income';
import { IExpense } from '../models/Expense';

// שירות יצירת PDF (בסיסי ללא PDFKit)
export class PDFService {
  
  // פונקציה להמרת אופן תשלום לעברית
  private getPaymentMethodHebrew(method: string): string {
    const methods: { [key: string]: string } = {
      'cash': 'מזומן',
      'check': 'המחאה',
      'credit': 'כרטיס אשראי',
      'bank_transfer': 'העברה בנקאית',
      'other': 'אחר'
    };
    return methods[method] || 'לא מוגדר';
  }

  // יצירת קבלה כטקסט (במקום PDF)
  async generateReceipt(income: IIncome): Promise<Buffer> {
    try {
      const receiptContent = `
=====================================
               קבלה
=====================================

מספר קבלה: ${income.receiptNumber}
תאריך: ${income.date.toLocaleDateString('he-IL')}

-------------------------------------
פרטי הלקוח:
-------------------------------------
${income.customer && typeof income.customer === 'object' ? 
  `שם: ${(income.customer as any).name || 'לא זמין'}
טלפון: ${(income.customer as any).phone || 'לא זמין'}
אימייל: ${(income.customer as any).email || 'לא זמין'}` : 
  'פרטי לקוח לא זמינים'
}

-------------------------------------
פרטי התשלום:
-------------------------------------
תיאור: ${income.description}
סכום: ₪${income.amount.toFixed(2)}
מע"מ: ₪${income.vatAmount.toFixed(2)}
סה"כ: ₪${income.totalAmount.toFixed(2)}
אופן תשלום: ${this.getPaymentMethodHebrew(income.payment.method)}

=====================================
תודה רבה!
נוצר בתאריך: ${new Date().toLocaleDateString('he-IL')}
=====================================
      `;
      
      return Buffer.from(receiptContent, 'utf8');
    } catch (error) {
      throw new Error(`שגיאה ביצירת הקבלה: ${error}`);
    }
  }

  // יצירת דוח הוצאות כטקסט
  async generateExpenseReport(expenses: IExpense[]): Promise<Buffer> {
    try {
      let reportContent = `
=====================================
             דוח הוצאות
=====================================

תאריך הדוח: ${new Date().toLocaleDateString('he-IL')}

-------------------------------------
פירוט הוצאות:
-------------------------------------
`;

      let totalAmount = 0;
      expenses.forEach((expense, index) => {
        reportContent += `
${index + 1}. ${expense.description}
   תאריך: ${expense.date.toLocaleDateString('he-IL')}
   סכום: ₪${expense.totalAmount.toFixed(2)}
   אופן תשלום: ${this.getPaymentMethodHebrew(expense.payment.method)}
`;
        totalAmount += expense.totalAmount;
      });

      reportContent += `
-------------------------------------
סיכום:
-------------------------------------
סה"כ הוצאות: ₪${totalAmount.toFixed(2)}

=====================================
      `;

      return Buffer.from(reportContent, 'utf8');
    } catch (error) {
      throw new Error(`שגיאה ביצירת דוח ההוצאות: ${error}`);
    }
  }

  // חילוץ נתונים מ-PDF (פונקציה בסיסית)
  async extractDataFromPDF(filePath: string): Promise<any> {
    try {
      // כאן היית צריך להשתמש בספריה כמו pdf-parse
      // לעת עתה נחזיר נתונים בסיסיים
      const fileName = path.basename(filePath);
      const fileStats = fs.statSync(filePath);
      
      return {
        fileName,
        fileSize: fileStats.size,
        uploadDate: new Date(),
        // נתונים נוספים שיכולים להיות מחולצים מה-PDF
        extractedText: 'טקסט שחולץ מקובץ PDF',
        amount: 0, // יש לממש חילוץ של סכום
        date: new Date(),
        description: `הוצאה מקובץ ${fileName}`
      };
    } catch (error) {
      throw new Error(`שגיאה בחילוץ נתונים מקובץ PDF: ${error}`);
    }
  }

  // שמירת קובץ בתיקייה
  async saveFile(buffer: Buffer, fileName: string): Promise<string> {
    try {
      const uploadDir = path.join(process.cwd(), 'uploads', 'documents');
      
      // יצירת תיקייה אם לא קיימת
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const filePath = path.join(uploadDir, fileName);
      fs.writeFileSync(filePath, buffer);
      
      return filePath;
    } catch (error) {
      throw new Error(`שגיאה בשמירת הקובץ: ${error}`);
    }
  }

  // בדיקת תקינות קובץ PDF
  async validatePDFFile(filePath: string): Promise<boolean> {
    try {
      const fileBuffer = fs.readFileSync(filePath);
      // בדיקה בסיסית של חתימת PDF
      const pdfHeader = fileBuffer.slice(0, 4).toString();
      return pdfHeader === '%PDF';
    } catch (error) {
      return false;
    }
  }
}

// יצירת instance של השירות
export const pdfService = new PDFService();
