import { connectToDatabase } from '../config/database';
import { Category } from '../models/Category';
import { Customer } from '../models/Customer';
import { Supplier } from '../models/Supplier';

// סקריפט לאכלוס נתונים בסיסיים
async function seedDatabase() {
  try {
    console.log('מתחיל אכלוס נתונים...');
    
    // חיבור לבסיס נתונים
    await connectToDatabase();
    
    // יצירת קטגוריות בסיסיות
    const categories = [
      { name: 'משכורת', description: 'תשלומי משכורות לעובדים', color: '#e74c3c' },
      { name: 'ריהוט', description: 'רכישת ריהוט למשרד', color: '#8e44ad' },
      { name: 'נקיון', description: 'שירותי נקיון ותחזוקה', color: '#3498db' },
      { name: 'קופה קטנה', description: 'הוצאות קטנות ויומיומיות', color: '#2ecc71' },
      { name: 'תחזוקה', description: 'תחזוקת מכשירים וציוד', color: '#f39c12' },
      { name: 'דואר ומשלוחים', description: 'שירותי דואר ומשלוחים', color: '#1abc9c' },
      { name: 'חשמל ומים', description: 'חשבונות חשמל ומים', color: '#e67e22' }
    ];

    for (const categoryData of categories) {
      const existingCategory = await Category.findOne({ name: categoryData.name });
      if (!existingCategory) {
        await Category.create(categoryData);
        console.log(`נוצרה קטגוריה: ${categoryData.name}`);
      }
    }

    // יצירת לקוח דמה
    const customerData = {
      name: 'לקוח דמה',
      email: 'customer@example.com',
      phone: '050-1234567',
      address: {
        street: 'רחב עין גדי 10',
        city: 'תל אביב',
        postalCode: '12345',
        country: 'ישראל'
      }
    };

    const existingCustomer = await Customer.findOne({ email: customerData.email });
    if (!existingCustomer) {
      await Customer.create(customerData);
      console.log('נוצר לקוח דמה');
    }

    // יצירת ספק דמה
    const supplierData = {
      name: 'ספק דמה',
      email: 'supplier@example.com',
      phone: '050-7654321',
      address: {
        street: 'רחב הרצל 20',
        city: 'תל אביב',
        postalCode: '67890',
        country: 'ישראל'
      }
    };

    const existingSupplier = await Supplier.findOne({ email: supplierData.email });
    if (!existingSupplier) {
      await Supplier.create(supplierData);
      console.log('נוצר ספק דמה');
    }

    console.log('אכלוס נתונים הושלם בהצלחה!');
    process.exit(0);
  } catch (error) {
    console.error('שגיאה באכלוס נתונים:', error);
    process.exit(1);
  }
}

// הפעלת הסקריפט
seedDatabase();
