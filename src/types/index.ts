// TypeScript type definitions for the bookkeeping system

// הגדרת ממשק כללי לתגובות API
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  statusCode?: number;
}

// הגדרת ממשק לפאגינציה
export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

// הגדרת ממשק לתגובות עם פאגינציה
export interface PaginatedResponse<T = any> {
  success: boolean;
  data: {
    items: T[];
    pagination: PaginationInfo;
  };
  error?: string;
  message?: string;
}

// אופני תשלום
export enum PaymentMethod {
  CASH = 'cash',
  CHECK = 'check',
  CREDIT = 'credit',
  BANK_TRANSFER = 'bank_transfer',
  OTHER = 'other'
}

// סטטוס מסמך
export enum DocumentStatus {
  DRAFT = 'draft',
  APPROVED = 'approved',
  CANCELLED = 'cancelled'
}

// סוגי דוחות
export enum ReportType {
  INCOME_VS_EXPENSE = 'income_vs_expense',
  INCOME_DETAILED = 'income_detailed',
  EXPENSE_DETAILED = 'expense_detailed',
  CASH_FLOW = 'cash_flow',
  MONTHLY = 'monthly',
  YEARLY = 'yearly',
  VAT = 'vat'
}

// ממשק עבור פרטי תשלום
export interface PaymentDetails {
  method: PaymentMethod;
  reference?: string;
  date?: Date;
  // פרטים ספציפיים לכל סוג תשלום
  creditCard?: {
    lastFourDigits: string;
    installments?: number;
  };
  check?: {
    number: string;
    bankNumber: string;
    accountNumber: string;
    dueDate: Date;
  };
  bankTransfer?: {
    bankNumber: string;
    accountNumber: string;
    reference: string;
  };
}

// ממשק עבור כתובת
export interface Address {
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

// ממשק עבור נתוני מע"מ
export interface VATInfo {
  rate: number;
  amount: number;
  included: boolean;
}

// ממשק עבור סיכום דוח
export interface ReportSummary {
  totalIncome: number;
  totalExpense: number;
  profit: number;
  profitMargin: number;
  totalTransactions: number;
  period: {
    startDate: Date;
    endDate: Date;
  };
}

// ממשק עבור פריט בדוח
export interface ReportItem {
  id: string;
  name: string;
  amount: number;
  count: number;
  percentage: number;
}

// ממשק עבור דוח תזרים מזומנים
export interface CashFlowItem {
  date: Date;
  description: string;
  type: 'income' | 'expense';
  amount: number;
  balance: number;
  category?: string;
  paymentMethod?: PaymentMethod;
}

// ממשק עבור סטטיסטיקות
export interface Statistics {
  totalCustomers: number;
  totalSuppliers: number;
  totalCategories: number;
  averageIncomePerCustomer: number;
  averageExpensePerCategory: number;
  mostUsedPaymentMethod: PaymentMethod;
}

// ממשק עבור נתוני Dashboard
export interface DashboardData {
  summary: ReportSummary;
  statistics: Statistics;
  recentTransactions: Array<{
    id: string;
    type: 'income' | 'expense';
    amount: number;
    date: Date;
    description: string;
  }>;
  monthlyTrends: Array<{
    month: string;
    income: number;
    expense: number;
    profit: number;
  }>;
}

// ממשק עבור פילטרים
export interface ReportFilters {
  startDate?: Date;
  endDate?: Date;
  customerId?: string;
  supplierId?: string;
  categoryId?: string;
  paymentMethod?: PaymentMethod;
  minAmount?: number;
  maxAmount?: number;
}

// ממשק עבור הגדרות מערכת
export interface SystemSettings {
  companyName: string;
  companyAddress: Address;
  companyPhone: string;
  companyEmail: string;
  vatNumber: string;
  defaultVATRate: number;
  currency: string;
  dateFormat: string;
  language: 'he' | 'en';
}

// ממשק עבור נתוני גיבוי
export interface BackupData {
  timestamp: Date;
  version: string;
  dataSize: number;
  collections: string[];
  checksum: string;
}
