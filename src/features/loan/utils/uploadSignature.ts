import { ref, uploadString, getDownloadURL } from "firebase/storage";
import type { FirebaseStorage } from "firebase/storage";

export const uploadSignature = async (storage: FirebaseStorage, base64: string) => {
  const name = `signatures/${Date.now()}.png`;
  const stRef = ref(storage, name);
  await uploadString(stRef, base64, "data_url");
  return getDownloadURL(stRef);
};