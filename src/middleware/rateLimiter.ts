import rateLimit from 'express-rate-limit';

// הגבלת בקשות כללית
export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 דקות
  max: 100, // מקסימום 100 בקשות לחלון זמן
  message: {
    success: false,
    error: 'יותר מדי בקשות, נסה שוב מאוחר יותר'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// הגבלת בקשות לAPI
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50,
  message: {
    success: false,
    error: 'יותר מדי בקשות ל-API'
  }
});

// הגבלת בקשות להעלאת קבצים
export const uploadLimiter = rateLimit({
  windowMs: 60 * 1000, // דקה
  max: 5, // 5 העלאות לדקה
  message: {
    success: false,
    error: 'יותר מדי העלאות קבצים'
  }
});
