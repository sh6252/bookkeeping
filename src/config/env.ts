/**
 * קובץ הגדרות משתני סביבה
 * 
 * קובץ זה אמור להכיל:
 * - טעינת משתני סביבה מקובץ .env
 * - בדיקת תקינות משתנים נדרשים
 * - הגדרת ערכי ברירת מחדל
 * - יצוא משתנים לשימוש ביישום
 * 
 * דוגמה למימוש:
 * import dotenv from 'dotenv';
 * 
 * dotenv.config();
 * 
 * export const config = {
 *   PORT: parseInt(process.env.PORT || '3000'),
 *   MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/bookkeeping',
 *   NODE_ENV: process.env.NODE_ENV || 'development',
 *   JWT_SECRET: process.env.JWT_SECRET || 'fallback-secret',
 *   UPLOAD_PATH: process.env.UPLOAD_PATH || './uploads',
 *   MAX_FILE_SIZE: parseInt(process.env.MAX_FILE_SIZE || '5242880'), // 5MB
 * };
 * 
 * // בדיקת משתנים נדרשים
 * const requiredEnvVars = ['MONGODB_URI'];
 * requiredEnvVars.forEach(envVar => {
 *   if (!process.env[envVar]) {
 *     console.error(`❌ Missing required environment variable: ${envVar}`);
 *     process.exit(1);
 *   }
 * });
 */

// TODO: להוסיף את הקוד לעיל
