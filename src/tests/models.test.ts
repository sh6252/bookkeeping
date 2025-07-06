import { Income } from '../models/Income';
import { Expense } from '../models/Expense';
import { Customer } from '../models/Customer';
import { connectToDatabase } from '../config/database';

// בדיקות בסיסיות למודלים
describe('Income Model Tests', () => {
  beforeAll(async () => {
    await connectToDatabase();
  });

  test('should create income with receipt number', async () => {
    const customer = await Customer.create({
      name: 'Test Customer',
      email: 'test@example.com'
    });

    const income = await Income.create({
      customer: customer._id,
      description: 'Test Income',
      amount: 1000,
      vatAmount: 170,
      payment: {
        method: 'cash'
      }
    });

    expect(income.receiptNumber).toBeDefined();
    expect(income.totalAmount).toBe(1170);
  });

  test('should generate unique receipt numbers', async () => {
    const receiptNumber1 = await Income.generateReceiptNumber();
    const receiptNumber2 = await Income.generateReceiptNumber();
    
    expect(receiptNumber1).not.toBe(receiptNumber2);
  });
});

describe('Expense Model Tests', () => {
  test('should create expense with reference number', async () => {
    const referenceNumber = await Expense.generateReferenceNumber();
    expect(referenceNumber).toMatch(/^EXP\d{4}\d{4}$/);
  });
});

describe('Payment Details Tests', () => {
  test('should validate credit card details', async () => {
    const customer = await Customer.create({
      name: 'Credit Test',
      email: 'credit@example.com'
    });

    const income = await Income.create({
      customer: customer._id,
      description: 'Credit Card Payment',
      amount: 500,
      vatAmount: 85,
      payment: {
        method: 'credit',
        creditCard: {
          lastFourDigits: '1234',
          installments: 3
        }
      }
    });

    expect(income.payment.creditCard?.lastFourDigits).toBe('1234');
    expect(income.payment.creditCard?.installments).toBe(3);
  });

  test('should validate check details', async () => {
    const customer = await Customer.create({
      name: 'Check Test',
      email: 'check@example.com'
    });

    const income = await Income.create({
      customer: customer._id,
      description: 'Check Payment',
      amount: 2000,
      vatAmount: 340,
      payment: {
        method: 'check',
        check: {
          number: '123456',
          bankNumber: '12',
          accountNumber: '123456789',
          dueDate: new Date('2025-08-01')
        }
      }
    });

    expect(income.payment.check?.number).toBe('123456');
    expect(income.payment.check?.bankNumber).toBe('12');
  });
});
