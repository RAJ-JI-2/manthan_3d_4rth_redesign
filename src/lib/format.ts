/** Formats a consultation price in the currency the seeker selected. */
export function formatPrice(amount: number, currency: string): string {
  return currency === "USD"
    ? `$${amount.toLocaleString("en-US")}`
    : `₹${amount.toLocaleString("en-IN")}`;
}
