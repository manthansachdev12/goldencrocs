import { getOrderById } from "./getOrder";
import { getOrdersByEmail } from "./getOrdersByEmail";

export async function routeIntent(intent: any, message: string) {

  const emailMatch = message.match(
    /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/
  );

  const orderIdMatch = message.match(/\b\d{3,}\b/);

  /* ---------- EMAIL LOOKUP FIRST ---------- */

  if (emailMatch) {

    const email = emailMatch[0];

    const orders = await getOrdersByEmail(email);

    if (!orders || orders.length === 0) {
      return `I couldn't find any orders associated with ${email}.`;
    }

    const orderList = orders
      .map((o: any) =>
        `📦 Order ${o.orderId} → ${o.product} (${o.status})`
      )
      .join("\n");

    return `Here are your orders:\n\n${orderList}`;
  }

  /* ---------- ORDER ID LOOKUP ---------- */

  if (orderIdMatch) {

    const orderId = orderIdMatch[0];

    const order = await getOrderById(orderId);

    if (!order) {
      return `I couldn't find any order with ID ${orderId}.`;
    }

    return `
📦 Order ${order.orderId}

Product: ${order.product}
Status: ${order.status}
Price: $${order.price}
`;
  }

  return null;
}