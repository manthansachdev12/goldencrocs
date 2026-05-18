import { collection, query, where, getDocs } from "firebase/firestore";
import { db, auth } from "./firebase";

export async function getOrdersByEmail(email: string) {

  const user = auth.currentUser;

  if (!user || user.email !== email) return null;

  const q = query(
    collection(db, "orders"),
    where("userId", "==", user.uid)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map(doc => doc.data());
}