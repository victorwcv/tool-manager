import { type FirebaseApp, initializeApp } from "firebase/app";
import { type Auth, getAuth, signInAnonymously } from "firebase/auth";
import { Firestore, getFirestore } from "firebase/firestore";
import { type FirebaseStorage, getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

let firebaseInstance: FirebaseApp | undefined;
let authInstance: Auth | undefined;
let dbInstance: Firestore | undefined;
let storageInstance: FirebaseStorage | undefined;

const getFirebase = (): {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
  storage: FirebaseStorage;
} => {
  if (!firebaseInstance) {
    firebaseInstance = initializeApp(firebaseConfig);
    authInstance = getAuth(firebaseInstance);
    dbInstance = getFirestore(firebaseInstance);
    storageInstance = getStorage(firebaseInstance);
    signInAnonymously(authInstance);
  }
  return {
    app: firebaseInstance,
    auth: authInstance!,
    db: dbInstance!,
    storage: storageInstance!,
  };
};

export default getFirebase;

export type FirebaseCtx = ReturnType<typeof getFirebase>;
