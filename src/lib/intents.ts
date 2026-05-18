export enum Intent {
  TRACK_ORDER = "TRACK_ORDER",
  RETURN_REQUEST = "RETURN_REQUEST",
  CANCEL_ORDER = "CANCEL_ORDER",
  PRODUCT_QUERY = "PRODUCT_QUERY",
  HUMAN_SUPPORT = "HUMAN_SUPPORT",
  GENERAL = "GENERAL"
}

export function detectIntent(message: string): Intent {

  const msg = message.toLowerCase();

  if (
    msg.includes("track") ||
    msg.includes("order") ||
    msg.includes("where is") ||
    msg.includes("status")
  )
    return Intent.TRACK_ORDER;

  if (msg.includes("return"))
    return Intent.RETURN_REQUEST;

  if (msg.includes("cancel"))
    return Intent.CANCEL_ORDER;

  if (msg.includes("product") || msg.includes("spec"))
    return Intent.PRODUCT_QUERY;

  if (msg.includes("human") || msg.includes("agent"))
    return Intent.HUMAN_SUPPORT;

  return Intent.GENERAL;
}