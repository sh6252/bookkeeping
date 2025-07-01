/**
 * תוכנת ביניים לטיפול בשגיאות - Error Handler Middleware
 * 
 * קובץ זה אמור להכיל:
 * - טיפול מרכזי בכל השגיאות של היישום
 * - לוגים מפורטים לצורכי ניפוי באגים
 * - תגובות שגיאה אחידות
 * - הסתרת פרטים רגישים בסביבת פרודקשן
 * 
 * דוגמה למימוש:
 * import { Request, Response, NextFunction } from 'express';
 * import { Error as MongooseError } from 'mongoose';
 * 
 * // אינטרפייס לשגיאה מותאמת אישית
 * interface CustomError extends Error {
 *   statusCode?: number;
 *   isOperational?: boolean;
 * }
 * 
 * // קלאס לשגיאות יישום
 * export class AppError extends Error {
 *   public statusCode: number;
 *   public isOperational: boolean;
 * 
 *   constructor(message: string, statusCode: number) {
 *     super(message);
 *     this.statusCode = statusCode;
 *     this.isOperational = true;
 * 
 *     Error.captureStackTrace(this, this.constructor);
 *   }
 * }
 * 
 * // טיפול בשגיאות MongoDB
 * const handleMongoError = (error: any): AppError => {
 *   if (error.code === 11000) {
 *     // שגיאת Duplicate Key
 *     const field = Object.keys(error.keyValue)[0];
 *     const value = error.keyValue[field];
 *     return new AppError(`${field} '${value}' כבר קיים במערכת`, 409);
 *   }
 * 
 *   if (error.name === 'ValidationError') {
 *     // שגיאות ולידציה של Mongoose
 *     const errors = Object.values(error.errors).map((err: any) => err.message);
 *     return new AppError(errors.join('. '), 400);
 *   }
 * 
 *   if (error.name === 'CastError') {
 *     // שגיאת המרת סוג נתונים
 *     return new AppError('מזהה לא תקין', 400);
 *   }
 * 
 *   return new AppError('שגיאת מסד נתונים', 500);
 * };
 * 
 * // שליחת שגיאה בסביבת פיתוח
 * const sendErrorDev = (err: CustomError, res: Response) => {
 *   res.status(err.statusCode || 500).json({
 *     success: false,
 *     error: err.message,
 *     stack: err.stack,
 *     details: err
 *   });
 * };
 * 
 * // שליחת שגיאה בסביבת פרודקשן
 * const sendErrorProd = (err: CustomError, res: Response) => {
 *   // שגיאות אופרציונליות - בטוחות לשליחה ללקוח
 *   if (err.isOperational) {
 *     res.status(err.statusCode || 500).json({
 *       success: false,
 *       error: err.message
 *     });
 *   } else {
 *     // שגיאות תכנות - הסתרת פרטים
 *     console.error('ERROR 💥', err);
 *     
 *     res.status(500).json({
 *       success: false,
 *       error: 'משהו השתבש!'
 *     });
 *   }
 * };
 * 
 * // לוגים של שגיאות
 * const logError = (err: CustomError, req: Request) => {
 *   const timestamp = new Date().toISOString();
 *   const method = req.method;
 *   const url = req.originalUrl;
 *   const ip = req.ip;
 *   
 *   console.error(`[${timestamp}] ${method} ${url} - IP: ${ip}`);
 *   console.error(`Status: ${err.statusCode || 500}`);
 *   console.error(`Message: ${err.message}`);
 *   
 *   if (process.env.NODE_ENV === 'development') {
 *     console.error(`Stack: ${err.stack}`);
 *   }
 * };
 * 
 * // Middleware ראשי לטיפול בשגיאות
 * export const globalErrorHandler = (
 *   err: CustomError,
 *   req: Request,
 *   res: Response,
 *   next: NextFunction
 * ) => {
 *   // הגדרת ברירת מחדל
 *   err.statusCode = err.statusCode || 500;
 *   
 *   // לוג השגיאה
 *   logError(err, req);
 * 
 *   // טיפול בסוגי שגיאות שונים
 *   let error = { ...err };
 *   error.message = err.message;
 * 
 *   // שגיאות MongoDB
 *   if (err.name === 'ValidationError' || err.name === 'CastError' || err.code === 11000) {
 *     error = handleMongoError(err);
 *   }
 * 
 *   // שליחת תגובה בהתאם לסביבה
 *   if (process.env.NODE_ENV === 'development') {
 *     sendErrorDev(error, res);
 *   } else {
 *     sendErrorProd(error, res);
 *   }
 * };
 * 
 * // Middleware לטיפול בנתיבים לא קיימים
 * export const notFoundHandler = (req: Request, res: Response, next: NextFunction) => {
 *   const err = new AppError(`נתיב ${req.originalUrl} לא נמצא`, 404);
 *   next(err);
 * };
 * 
 * // Wrapper לפונקציות async
 * export const catchAsync = (fn: Function) => {
 *   return (req: Request, res: Response, next: NextFunction) => {
 *     fn(req, res, next).catch(next);
 *   };
 * };
 * 
 * // טיפול בשגיאות Promise שלא נתפסו
 * process.on('unhandledRejection', (reason: any, promise: Promise<any>) => {
 *   console.error('Unhandled Rejection at:', promise, 'reason:', reason);
 *   process.exit(1);
 * });
 * 
 * // טיפול בחריגות שלא נתפסו
 * process.on('uncaughtException', (err: Error) => {
 *   console.error('Uncaught Exception thrown:', err);
 *   process.exit(1);
 * });
 */

// TODO: להוסיף את הקוד לעיל
