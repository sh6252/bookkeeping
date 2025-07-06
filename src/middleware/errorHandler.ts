import { Request, Response, NextFunction } from 'express';
import { env } from '../config/env';

// הגדרת ממשק עבור שגיאות מותאמות
interface CustomError extends Error {
  statusCode?: number;
  code?: number;
  keyPattern?: any;
  keyValue?: any;
  errors?: any;
}

// פונקציה לטיפול בשגיאות MongoDB
const handleMongoDBError = (error: CustomError) => {
  let message = 'שגיאה בבסיס הנתונים';
  let statusCode = 500;

  // שגיאת duplicate key
  if (error.code === 11000) {
    const field = Object.keys(error.keyValue || {})[0];
    message = `הערך ${field} כבר קיים במערכת`;
    statusCode = 400;
  }

  // שגיאת validation
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors || {}).map((val: any) => val.message);
    message = messages.join(', ');
    statusCode = 400;
  }

  // שגיאת cast (פורמט שגוי)
  if (error.name === 'CastError') {
    message = 'פורמט נתונים שגוי';
    statusCode = 400;
  }

  return { message, statusCode };
};

// פונקציה לטיפול בשגיאות JWT
const handleJWTError = (error: CustomError) => {
  let message = 'טוקן לא תקין';
  let statusCode = 401;

  if (error.name === 'TokenExpiredError') {
    message = 'טוקן פג תוקף';
  }

  if (error.name === 'JsonWebTokenError') {
    message = 'טוקן לא תקין';
  }

  return { message, statusCode };
};

// מידלוואר לטיפול בשגיאות
export const errorHandler = (
  error: CustomError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('Error occurred:', error);

  let statusCode = error.statusCode || 500;
  let message = error.message || 'שגיאה בשרת';

  // טיפול בשגיאות MongoDB
  if (error.name === 'ValidationError' || error.name === 'CastError' || error.code === 11000) {
    const mongoError = handleMongoDBError(error);
    statusCode = mongoError.statusCode;
    message = mongoError.message;
  }

  // טיפול בשגיאות JWT
  if (error.name === 'TokenExpiredError' || error.name === 'JsonWebTokenError') {
    const jwtError = handleJWTError(error);
    statusCode = jwtError.statusCode;
    message = jwtError.message;
  }

  // הכנת תגובה
  const errorResponse: any = {
    success: false,
    error: message,
    statusCode
  };

  // הוספת פרטים נוספים במצב פיתוח
  if (env.NODE_ENV === 'development') {
    errorResponse.stack = error.stack;
    errorResponse.details = error;
  }

  res.status(statusCode).json(errorResponse);
};

// מידלוואר לטיפול בנתיבים שלא נמצאו
export const notFoundHandler = (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: `נתיב ${req.originalUrl} לא נמצא`,
    statusCode: 404
  });
};

// מידלוואר לטיפול בשגיאות async
export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
