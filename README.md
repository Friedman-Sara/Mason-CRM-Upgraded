# מערכת ניהול לקוחות וספקים 

מערכת פול-סטאק לניהול עסק — לקוחות, תשלומים, הוצאות, ספקים ומסמכים, הכל במקום אחד.

---

## סקירה כללית

מערכת multi-user לניהול עסק קטן-בינוני. כל משתמש מנהל את הנתונים שלו בצורה מבודדת ומאובטחת.

- **ניהול לקוחות** — CRUD מלא עם soft delete, סטטוס לקוח (פעיל / בהמתנה) וסימון מעקב
- **תשלומים והוצאות** — רישום הכנסות והוצאות (חומרים) לפי לקוח עם תיעוד תאריכים
- **דשבורד פיננסי** — גרפי יתרה מצטברת חודשיים ושנתיים מול תשלומים והוצאות
- **ניהול ספקים** — רשימת ספקים עם מעקב חובות לכל ספק בנפרד
- **מסמכים** — העלאת קבצים ושיוכם ללקוח (PDF, תמונות)
- **לוח פתקיות** — sticky notes להערות ותזכורות מהירות
- **הרשאות משתמש** — כל user מבודד לחלוטין ורואה אך ורק את הנתונים שלו

---

## טכנולוגיות

**Frontend** — React + TypeScript, Redux לניהול state, Material UI לרכיבים, Chart.js לגרפים, React Router לניווט

**Backend** — Node.js + Express + TypeScript, JWT לאימות, bcrypt להצפנת סיסמאות, Multer להעלאת קבצים, Joi לvalidation

**DB** — MySQL (MariaDB), שם בסיס הנתונים: `customersdb`

---

## התקנה והרצה

### דרישות מקדימות
- Node.js
- MySQL / XAMPP עם MariaDB
- npm

### שלב 1 — בסיס הנתונים
ייבוא קובץ ה-SQL:
```
DataBase/customersdb.sql
```
ב-phpMyAdmin או דרך שורת הפקודה.

### שלב 2 — Backend
```bash
cd Backend
npm install
npm start
```
השרת עולה על פורט **3002**

### שלב 3 — Frontend
```bash
cd Frontend
npm install
npm start
```
הפרונטאנד עולה על פורט **3000**

---

## מבנה התיקיות

```
📁 Backend/
   └── src/
       ├── 2-utils/        → config, DB connection, JWT utils, logger
       ├── 3-middleWare/   → auth middleware, error handling, file upload
       ├── 4-models/       → כל המודלים עם validation (Joi)
       ├── 5-logic/        → לוגיקה עסקית — שאילתות ועיבוד נתונים
       └── 6-controllers/  → routes ו-endpoints

📁 Frontend/
   └── src/
       ├── Components/     → AuthArea, DataArea, HomeArea, LayoutArea
       ├── Models/         → טיפוסי TypeScript
       ├── Redux/          → ניהול state של אימות
       ├── Services/       → קריאות לAPI
       └── Utils/          → config, notifications, hooks

📁 DataBase/
   └── customersdb.sql     → סכמה + נתוני דוגמה
```

---

## נקודות קצה עיקריות (API)

```
POST   /api/register          ← הרשמה
POST   /api/login             ← התחברות

GET    /api/customers         ← כל הלקוחות (עם pagination + חיפוש חופשי)
POST   /api/customers         ← הוספת לקוח
PUT    /api/customers/:id     ← עדכון לקוח
DELETE /api/customers/:id     ← מחיקה

GET    /api/customers/:id/payments    ← תשלומים ללקוח
POST   /api/customers/:id/payments   ← הוספת תשלום
GET    /api/customers/:id/expenses   ← הוצאות ללקוח
POST   /api/customers/:id/expenses   ← הוספת הוצאה

GET    /api/suppliers         ← רשימת ספקים
POST   /api/suppliers         ← הוספת ספק

GET    /api/sticky-notes      ← פתקיות
POST   /api/sticky-notes      ← פתקה חדשה
```

---

## הערות טכניות

- כל ה-routes המוגנים דורשים `Authorization: Bearer <token>` בheader
- קבצים שמועלים נשמרים ב-`Backend/uploads/`
- ה-`customerStatus` עובד עם ערכים: `1` = פעיל, `2` = בהמתנה, `0` = מחוק
- הגרפים מחשבים **יתרה מצטברת** — לא רווח חודשי בלבד

---

