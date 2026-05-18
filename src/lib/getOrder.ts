import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "./firebase";

export async function getOrderById(orderId: string) {

  const q = query(
    collection(db, "orders"),
    where("orderId", "==", Number(orderId))
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) return null;

  return snapshot.docs[0].data();
}