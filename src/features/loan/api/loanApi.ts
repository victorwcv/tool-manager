import {
  addDoc,
  collection,
  doc,
  getDocs,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import type { Loan, LoanWrite } from "@/types";
import { COL_LOANS, COL_COUNTERS } from "./collections";
import type { Firestore } from "firebase/firestore";

// ---------- READ ----------
export const subscribeLoans = (db: Firestore, cb: (loans: Loan[]) => void) => {
  const q = query(collection(db, COL_LOANS));
  return onSnapshot(q, (snap) =>
    cb(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Loan) })))
  );
};

// ---------- CREATE ----------
export const createLoan = async (
  db: Firestore,
  loan: Omit<Loan, "id" | "voucherId" | "outAt" | "dueAt"> & { days: number }
) => {
  const voucherId = await getNextVoucherId(db);
  const now = serverTimestamp();
  const due = Timestamp.fromDate(
    new Date(Date.now() + loan.days * 24 * 60 * 60 * 1000)
  );

  const newLoan: LoanWrite = {
    ...loan,
    voucherId,
    outAt: now,
    dueAt: due,
  };

  const docRef = await addDoc(collection(db, COL_LOANS), newLoan);
  return { id: docRef.id, voucherId };
};

// ---------- UPDATE (devolución) ----------
export const returnLoan = async (db: Firestore, id: string) =>
  updateDoc(doc(db, COL_LOANS, id), { backAt: serverTimestamp() });

// ---------- AUX (transacción voucher único) ----------
const getNextVoucherId = async (db: Firestore) => {
  const counterRef = doc(db, COL_COUNTERS, "voucher");
  return runTransaction(db, async (tx) => {
    const snap = await tx.get(counterRef);
    const next = (snap.data()?.seq || 0) + 1;
    tx.set(counterRef, { seq: next });
    const year = new Date().getFullYear().toString().slice(-2);
    return `TB-${year}-${String(next).padStart(4, "0")}`;
  });
};

// ---------- AUX ----------
export const getLoanByVoucher = async (db: Firestore, voucherId: string) => {
  const q = query(collection(db, COL_LOANS), where("voucherId", "==", voucherId));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  const doc = snap.docs[0];
  return { id: doc.id, ...(doc.data() as Loan) };
};