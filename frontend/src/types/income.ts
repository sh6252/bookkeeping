export interface Income {
  _id?: string;
  receiptNumber: string;
  date: string;
  customer: string;
  amount: number;
  vat: number;
  paymentType: 'cash' | 'credit' | 'check' | 'bank';
  paymentDetails: any;
  details?: string;
  printDate?: string;
}
