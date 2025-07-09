export interface Expense {
  _id?: string;
  referenceNumber: string;
  date: string;
  supplier: string;
  category: string;
  amount: number;
  vat: number;
  paymentType: 'cash' | 'credit' | 'check' | 'bank';
  paymentDetails: any;
  document?: string;
}
