/**
 * Formats an integer or float amount into Indian Rupee (INR) currency format.
 * Example: 149000 -> "₹1,49,000"
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
