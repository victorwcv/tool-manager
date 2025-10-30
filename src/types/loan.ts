import type { FieldValue, Timestamp } from "firebase/firestore";

// Lectura (Firestore ya convirtió FieldValue → Timestamp)
export interface Loan {
  id?: string;
  voucherId: string;
  toolId: string;
  toolName: string;
  borrowerName: string;
  otNumber: string;
  outAt: Timestamp;
  dueAt: Timestamp;
  backAt?: Timestamp;
  signatureUrl?: string;
}

// Escritura (puede contener FieldValue)
export interface LoanWrite extends Omit<Loan, "outAt" | "dueAt" | "backAt"> {
  outAt: FieldValue;
  dueAt: FieldValue;
  backAt?: FieldValue;
}