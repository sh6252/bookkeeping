import mongoose from 'mongoose';
import { env } from './env';

// הגדרת אפשרויות החיבור
const connectOptions = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  family: 4
};

// פונקציה לחיבור לבסיס הנתונים
export const connectToDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(env.MONGODB_URI, connectOptions);
    console.log('התחברתי בהצלחה לבסיס הנתונים MongoDB');
  } catch (error) {
    console.error('שגיאה בחיבור לבסיס הנתונים:', error);
    throw error;
  }
};

// פונקציה לניתוק מבסיס הנתונים
export const disconnectFromDatabase = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    console.log('התנתקתי מבסיס הנתונים');
  } catch (error) {
    console.error('שגיאה בניתוק מבסיס הנתונים:', error);
    throw error;
  }
};

// מאזין לאירועי חיבור
mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (error) => {
  console.error('Mongoose connection error:', error);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected from MongoDB');
});

// סגירת החיבור בעת סיום התהליך
process.on('SIGINT', async () => {
  await disconnectFromDatabase();
  process.exit(0);
});
