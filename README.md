
# מערכת הנהלת חשבונות לעסקים — Bookkeeping System

ב"ה

פרויקט סיום במדעי המחשב — מערכת הנהלת חשבונות מקצועית, רספונסיבית ונגישה לעסקים קטנים/זעירים/פטורים/מורשים.

## תיאור הפרויקט

מערכת מקיפה לניהול הכנסות, הוצאות, לקוחות, ספקים, קטגוריות, דוחות, העלאת קבצים, גרפים, הורדת PDF — עם דגש על עיצוב, UX, נגישות, RTL, קונטרסט, ולידציה.

## מצב הפרויקט

✅ **הושלם**: כל הפיצ'רים המרכזיים, כולל עיצוב ו-UX מתקדמים, נגישות מלאה, רספונסיביות, RTL, ולידציה, דוחות גרפיים, העלאת קבצים, הורדת PDF, Loader, Empty State, Tooltip, קונטרסט, תיאורים נגישים, וסטנדרטים מקצועיים.

## תכונות עיקריות

### פרונטנד (React + TypeScript + MUI)
- עיצוב מודרני, רספונסיבי, RTL מלא
- נגישות (ARIA, קונטרסט, ניווט מקלדת, תיאורים)
- טפסים דינמיים עם ולידציה מתקדמת
- טבלאות עם קווי הפרדה, רקע מעבר צבע, כפתורי פעולה מונגשים, Tooltip, Empty State
- העלאת קבצים (Drag & Drop, הצגת שם קובץ, אייקון, מחיקה)
- דוחות גרפיים אינטראקטיביים (Chart.js)
- הורדת PDF (בקרוב)
- Loader אוניברסלי, Snackbar, Divider, פסי צבע דקורטיביים
- UX מקצועי, תיאורים נגישים, רספונסיביות מלאה

### בקאנד (Node.js + TypeScript + MongoDB)
- REST API מלא לכל הישויות
- העלאת קבצים (Multer)
- עיבוד PDF (pdf-parse)
- ולידציה (Joi)
- בדיקות אוטומטיות (Jest)

### פיצ'רים עיקריים
- רישום הכנסות עם פרטי קבלה, חישוב מע"מ, מספר קבלה אוטומטי
- ניהול לקוחות, ספקים, קטגוריות
- רישום הוצאות עם מספר אסמכתא, העלאת קבצי PDF, חילוץ נתונים
- דוחות גרפיים: הכנסות מול הוצאות, לפי לקוח, לפי קטגוריה, לפי אופן תשלום
- דוחות PDF (בקרוב)
- Loader, Snackbar, Tooltip, Empty State, Divider, פסי צבע דקורטיביים
- ניווט מונגש, RTL, רספונסיביות, קונטרסט גבוה

## טכנולוגיות

- **Frontend**: React, TypeScript, Material-UI (MUI), Chart.js, RTL, ARIA
- **Backend**: Node.js, TypeScript, Express, MongoDB, Mongoose
- **Testing**: Jest
- **File Upload**: Multer
- **PDF Processing**: pdf-parse

## הרצת הפרונטנד (React)

1. מעבר לתיקיית הפרונטנד:
   ```bash
   cd frontend
   ```
2. התקנת תלויות:
   ```bash
   npm install
   ```
3. הרצת פיתוח:
   ```bash
   npm start
   ```
4. המערכת תעלה על http://localhost:3000 (או פורט אחר)

## UX ודוגמאות מסך

- עיצוב מודרני, צבעים דינמיים, RTL, קונטרסט גבוה
- טפסים וטבלאות עם Loader, Empty State, Tooltip, Divider, Snackbar
- העלאת קבצים Drag & Drop עם הצגת שם קובץ ואייקון
- גרפים אינטראקטיביים, כרטיסי סטטיסטיקה, דוחות צבעוניים
- ניווט מונגש, תיאורים, תמיכה מלאה בניידים

## נגישות (Accessibility)
- תמיכה מלאה ב-ARIA, קונטרסט, ניווט מקלדת, תיאורים נגישים
- כל הכפתורים, טפסים, טבלאות, דוחות וגרפים מונגשים
- RTL מלא, רספונסיביות, Empty State ברור, Loader עם תיאור

## תרומה וסטנדרטים
- שמירה על קוד קריא, מופרד, עם טיפוסי TypeScript
- PR/Issue ב-GitHub, בדיקות אוטומטיות, תיעוד
- הקפדה על עיצוב, UX, ונגישות בכל פיצ'ר


## התקנה והרצה (Backend)

### דרישות מוקדמות
- Node.js (16+)
- MongoDB (מקומי או Atlas)
- npm

### שלבי התקנה
1. **שכפול הפרויקט**:
   ```bash
   git clone [URL של הפרויקט]
   cd project
   ```
2. **התקנת תלויות**:
   ```bash
   npm install
   ```
3. **הגדרת משתני סביבה**:
   העתק את קובץ `.env.example` ל-`.env` ועדכן את הערכים:
   ```
   NODE_ENV=development
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/bookkeeping
   VAT_RATE=17
   ```
4. **אכלוס נתונים בסיסיים**:
   ```bash
   npx ts-node src/scripts/seedDatabase.ts
   ```
5. **הפעלת השרת**:
   ```bash
   npm start
   ```
השרת יפעל על http://localhost:3000


## API Endpoints

### הכנסות
- `GET /api/income` - קבלת כל ההכנסות
- `POST /api/income` - יצירת הכנסה חדשה
- `GET /api/income/:id` - קבלת הכנסה ספציפית
- `PUT /api/income/:id` - עדכון הכנסה
- `DELETE /api/income/:id` - מחיקת הכנסה
- `GET /api/income/:id/receipt` - הורדת קבלה

### הוצאות
- `GET /api/expenses` - קבלת כל ההוצאות
- `POST /api/expenses` - יצירת הוצאה חדשה
- `GET /api/expenses/:id` - קבלת הוצאה ספציפית
- `PUT /api/expenses/:id` - עדכון הוצאה
- `DELETE /api/expenses/:id` - מחיקת הוצאה
- `POST /api/expenses/upload` - העלאת קובץ PDF
- `POST /api/expenses/from-pdf` - יצירת הוצאה מ-PDF

### לקוחות
- `GET /api/customers` - קבלת כל הלקוחות
- `POST /api/customers` - יצירת לקוח חדש
- `GET /api/customers/:id` - קבלת לקוח ספציפי
- `PUT /api/customers/:id` - עדכון לקוח
- `DELETE /api/customers/:id` - מחיקת לקוח

### דוחות
- `GET /api/reports/income-vs-expense` - דוח הכנסות מול הוצאות
- `GET /api/reports/income-detailed` - דוח הכנסות מפורט
- `GET /api/reports/expense-detailed` - דוח הוצאות מפורט
- `GET /api/reports/cash-flow` - דוח תזרים מזומנים


## בניה ובדיקות

### בניית הפרויקט
```bash
npm run build
```

### הרצת בדיקות
```bash
npm test
```

### הרצת השרת במצב פיתוח
```bash
npm run dev
```

src/
uploads/

## מבנה הפרויקט

```
src/
├── config/          # קבצי הגדרות
├── controllers/     # בקרים (logic עסקי)
├── models/          # מודלים של MongoDB
├── routes/          # נתיבי API
├── services/        # שירותים (PDF, קבצים)
├── middleware/      # middleware (שגיאות, validation)
├── types/           # הגדרות TypeScript
├── utils/           # פונקציות עזר
├── scripts/         # סקריפטים (אכלוס נתונים)
└── tests/           # בדיקות

uploads/
├── expenses/       # קבצי הוצאות
└── temp/           # קבצים זמניים
frontend/
├── src/
│   ├── components/  # קומפוננטות React
│   ├── pages/       # עמודים ראשיים
│   ├── api/         # קריאות API
│   ├── types/       # טיפוסים
│   └── utils/       # פונקציות עזר
└── public/          # קבצי סטטיים
```


## פיתוח נוסף

### תכונות עתידיות
- [ ] אימות משתמשים (JWT)
- [ ] PDF מלא (עם PDFKit)
- [ ] דוחות מתקדמים
- [ ] גיבוי אוטומטי
- [ ] התראות
- [ ] API לחשבוניות
- [ ] אינטגרציה עם בנקים
- [ ] אפליקציית מובייל
- [ ] דוחות מס


## תמיכה
לשאלות, הצעות או בעיות — ניתן לפנות בפרטי הקשר המופיעים בפרופיל GitHub.

---

**רישיון**: MIT
**גרסה**: 1.0.0
**תאריך יצירה**: יולי 2025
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
