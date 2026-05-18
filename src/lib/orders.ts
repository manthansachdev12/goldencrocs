import { collection, addDoc } from "firebase/firestore";
import { db, auth } from "./firebase";

export async function createOrder(product: any) {

  const user = auth.currentUser;

  if (!user) {
    alert("Please login first");
    return;
  }

  const orderId = Math.floor(Math.random() * 100000);

  try {

    await addDoc(collection(db, "orders"), {
      orderId: orderId,
      product: product.name,
      price: product.price,
      userId: user.uid,
      status: "Processing",
      createdAt: Date.now()
    });

    alert(`Order placed successfully! Order ID: ${orderId}`);

  } catch (error) {

    console.error("Order error:", error);

  }
}