import dotenv from 'dotenv';

// טעינת משתני סביבה
dotenv.config();

// הגדרת הממשק של משתני הסביבה
interface Environment {
  NODE_ENV: string;
  PORT: number;
  MONGODB_URI: string;
  JWT_SECRET: string;
  VAT_RATE: number;
}

// ולידציה של משתני הסביבה
const getEnvVar = (key: string, defaultValue?: string): string => {
  const value = process.env[key] || defaultValue;
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

const getEnvNumber = (key: string, defaultValue?: number): number => {
  const value = process.env[key];
  if (!value) {
    if (defaultValue !== undefined) {
      return defaultValue;
    }
    throw new Error(`Missing required environment variable: ${key}`);
  }
  const num = parseInt(value, 10);
  if (isNaN(num)) {
    throw new Error(`Environment variable ${key} must be a number`);
  }
  return num;
};

// יצוא אובייקט הסביבה
export const env: Environment = {
  NODE_ENV: getEnvVar('NODE_ENV', 'development'),
  PORT: getEnvNumber('PORT', 3000),
  MONGODB_URI: getEnvVar('MONGODB_URI', 'mongodb://localhost:27017/bookkeeping'),
  JWT_SECRET: getEnvVar('JWT_SECRET', 'your-secret-key-here'),
  VAT_RATE: getEnvNumber('VAT_RATE', 17) // שיעור מע"מ ברירת מחדל
};

// הדפסת הגדרות הסביבה (בלי סודות)
console.log('Environment configuration:');
console.log(`- NODE_ENV: ${env.NODE_ENV}`);
console.log(`- PORT: ${env.PORT}`);
console.log(`- MONGODB_URI: ${env.MONGODB_URI.replace(/\/\/.*@/, '//***@')}`);
console.log(`- VAT_RATE: ${env.VAT_RATE}%`);
