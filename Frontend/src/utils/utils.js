import crypto from "crypto"

export function money(value) {
  if (value === undefined || value === null) return "₹0";
  return "₹" + Number(value).toLocaleString("en-IN");
}

export function generateKey() {
  return crypto.randomUUID();
}