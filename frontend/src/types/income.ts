/**
 * Interface representing an income record (הכנסה)
 */
/**
 * Details for each payment type (credit, check, bank, cash)
 */
export interface PaymentDetails {
  /** For all types */
  amount?: number;
  /** For credit card */
  last4?: string;
  installments?: number;
  /** For check */
  checkNumber?: string;
  bankNumber?: string;
  accountNumber?: string;
  dueDate?: string | Date;
  /** For bank transfer */
  reference?: string;
  bankName?: string;
  /** For all types */
  paymentDate?: string | Date;
}

export type IncomeStatus = 'draft' | 'final' | 'cancelled';

export interface Income {
  /** Unique ID (MongoDB) */
  readonly _id?: string;
  /** Receipt number */
  receiptNumber: string;
  /** Date of income (ISO string or Date) */
  date: string | Date;
  /** Customer name or ID */
  customer: string;
  /** Amount (net) */
  amount: number;
  /** VAT amount */
  vat: number;
  /** Payment type */
  paymentType: 'cash' | 'credit' | 'check' | 'bank';
  /** Payment details (bank, check, etc) */
  paymentDetails?: PaymentDetails;
  /** Description or notes */
  details?: string;
  /** Extra notes */
  notes?: string;
  /** Print/export date */
  printDate?: string | Date;
  /** Currency (default: ILS) */
  currency?: string;
  /** Status of the income record */
  status?: IncomeStatus;
  /** Creation date */
  createdAt?: string | Date;
  /** Last update date */
  updatedAt?: string | Date;
}
