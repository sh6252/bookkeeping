/**
 * קובץ הכניסה הראשי של השרת
 * 
 * קובץ זה אמור להכיל:
 * - יצירת שרת Express
 * - חיבור למסד הנתונים MongoDB
 * - הגדרת middleware כמו CORS, Helmet, Morgan
 * - חיבור כל הנתיבים (routes)
 * - הפעלת השרת על הפורט המוגדר
 * 
 * דוגמה למבנה:
 * import express from 'express';
 * import cors from 'cors';
 * import helmet from 'helmet';
 * import morgan from 'morgan';
 * import { connectDatabase } from './config/database';
 * import incomeRoutes from './routes/income';
 * import expenseRoutes from './routes/expenses';
 * 
 * const app = express();
 * app.use(cors());
 * app.use(helmet());
 * app.use(morgan('combined'));
 * app.use(express.json());
 * 
 * app.use('/api/income', incomeRoutes);
 * app.use('/api/expenses', expenseRoutes);
 * 
 * const PORT = process.env.PORT || 3000;
 * app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
 */

// TODO: להוסיף את הקוד לעיל
