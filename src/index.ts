import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { connectToDatabase } from './config/database';
import { env } from './config/env';
import { errorHandler } from './middleware/errorHandler';

// Import routes
import incomeRoutes from './routes/income';
import expenseRoutes from './routes/expenses';
import customerRoutes from './routes/customers';
import reportRoutes from './routes/reports';

// יצירת אפליקציית Express
const app = express();

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(morgan('combined'));

// Routes
app.use('/api/income', incomeRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/reports', reportRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'נתיב לא נמצא'
  });
});

// Start server
const startServer = async () => {
  try {
    // חיבור לבסיס הנתונים
    await connectToDatabase();
    console.log('התחברתי בהצלחה לבסיס הנתונים');

    // הפעלת השרת
    const PORT = env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`השרת פועל על פורט ${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error('שגיאה בהפעלת השרת:', error);
    process.exit(1);
  }
};

// הפעלת השרת
startServer();

export default app;
