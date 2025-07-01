# מערכת הנהלת חשבונות לעסקים

ב"ה

פרויקט סיום במדעי המחשב - מערכת הנהלת חשבונות לעסקים זעירים/פטורים/מורשים

## תיאור הפרויקט

מערכת מקיפה לניהול הכנסות והוצאות עסקיות, כולל יצירת קבלות, ניהול ספקים ולקוחות, ויצירת דוחות מפורטים.

## תכונות עיקריות

### הכנסות
- רישום הכנסות עם פרטי קבלה
- ניהול לקוחות
- תמיכה בסוגי תשלום שונים (מזומן, אשראי, צ'ק, העברה בנקאית)
- יצירת קבלות PDF
- חישוב מע"מ אוטומטי

### הוצאות
- רישום הוצאות עם אסמכתאות
- ניהול ספקים וקטגוריות
- העלאת קבצי PDF וקריאת נתונים מהם
- תמיכה בסוגי תשלום שונים

### דוחות
- דוח הכנסות מול הוצאות לפי תאריכים
- ניתוח הכנסות לפי לקוח, תאריך, סוג תשלום
- ניתוח הוצאות לפי קטגוריה, תאריך, סוג תשלום

## טכנולוגיות

- **Backend**: Node.js + TypeScript
- **Database**: MongoDB + Mongoose
- **Testing**: Jest
- **PDF Processing**: pdf-parse
- **File Upload**: Multer
- **Validation**: Joi

## מבנה הפרויקט

```
src/
├── config/          # הגדרות מסד נתונים וסביבה
├── controllers/     # בקרים לטיפול בבקשות
├── middleware/      # תוכנות ביניים (validation, error handling)
├── models/          # מודלים של MongoDB
├── routes/          # נתיבי API
├── services/        # שירותים (PDF, קבצים)
├── types/           # הגדרות TypeScript
├── utils/           # פונקציות עזר
└── tests/           # בדיקות אוטומטיות
```

## התקנה והרצה

1. **שכפול הפרויקט**:
   ```bash
   git clone https://github.com/sh6252/bookkeeping.git
   cd bookkeeping
   ```

2. **התקנת תלותים**:
   ```bash
   npm install
   ```

3. **הגדרת משתני סביבה**:
   ```bash
   cp .env.example .env
   # ערוך את הקובץ .env בהתאם לסביבה שלך
   ```

4. **הרצת המערכת**:
   ```bash
   # פיתוח
   npm run dev
   
   # בנייה
   npm run build
   
   # הרצה בפרודקשן
   npm start
   ```

5. **הרצת בדיקות**:
   ```bash
   npm test
   npm run test:coverage
   ```

## API Documentation

### הכנסות
- `GET /api/income` - קבלת כל ההכנסות
- `POST /api/income` - יצירת הכנסה חדשה
- `GET /api/income/:id` - קבלת הכנסה ספציפית
- `PUT /api/income/:id` - עדכון הכנסה
- `DELETE /api/income/:id` - מחיקת הכנסה
- `GET /api/income/:id/pdf` - הורדת קבלה PDF

### הוצאות
- `GET /api/expenses` - קבלת כל ההוצאות
- `POST /api/expenses` - יצירת הוצאה חדשה
- `GET /api/expenses/:id` - קבלת הוצאה ספציפית
- `PUT /api/expenses/:id` - עדכון הוצאה
- `DELETE /api/expenses/:id` - מחיקת הוצאה
- `POST /api/expenses/upload` - העלאת קובץ PDF

### דוחות
- `GET /api/reports/income-vs-expenses` - דוח הכנסות מול הוצאות
- `GET /api/reports/income-analysis` - ניתוח הכנסות
- `GET /api/reports/expense-analysis` - ניתוח הוצאות

## Git Workflow

- `main` - ענף ראשי יציב
- `development` - ענף פיתוח
- `feature/*` - ענפים לתכונות חדשות
- `bugfix/*` - ענפים לתיקון באגים

## רישיון

MIT License

## מחבר

פרויקט סיום - מדעי המחשב
This is an accounting website for small/exempt/licensed businesses, where income and expenses are managed and reports are produced.
