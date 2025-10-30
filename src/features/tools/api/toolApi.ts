import type { ToolFormValues } from "@/schemas/tool.schema";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  type DocumentReference,
  type Firestore,
} from "firebase/firestore";
import { COL_TOOLS } from "./collections";
import type { FirebaseStorage } from "firebase/storage";
import {
  ref as storageRef,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";
import type { Tool } from "@/types";

/**
 * Create a Firestore doc in "tools" collection. `db` must be an initialized Firestore instance.
 * Returns the created document id.
 */

export async function createTool(db: Firestore, data: ToolFormValues) {
  const newTool = {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    imageUrl: data.imageUrl || null,
    location: data.location || null,
    description: data.description || null,
    serialNumber: data.serialNumber || null,
    stock: data.stock || null,
    status: "available",
  };
  console.log("newTool", newTool);
  const docRef: DocumentReference = await addDoc(
    collection(db, COL_TOOLS),
    newTool
  );

  return docRef.id;
}

/**
 * Upload an image to Firebase Storage and return its public download URL.
 * `storage` must be an initialized Firebase Storage instance.
 */
export async function uploadToolImage(storage: FirebaseStorage, file: File) {
  const path = `tools/${Date.now()}_${file.name}`;
  const ref = storageRef(storage, path);
  await uploadBytes(ref, file);
  return await getDownloadURL(ref);
}

export async function allTools(db: Firestore): Promise<Tool[]> {
  const q = query(collection(db, COL_TOOLS));
  const snap = await getDocs(q);
  return snap.docs.map((doc) => {
    const data = doc.data();

    return {
      id: doc.id,
      ...data,
      createdAt: data.createdAt?.toDate?.() ?? data.createdAt,
      updatedAt: data.updatedAt?.toDate?.() ?? data.updatedAt,
    } as Tool;
  });
}

export async function deleteTool(db: Firestore, id: string) {
  const docRef = doc(db, COL_TOOLS, id);
  await deleteDoc(docRef);
}
