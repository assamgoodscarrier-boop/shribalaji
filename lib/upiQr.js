export function buildUpiUrl({ upiId, payeeName, amount, note, includeAmount = true }) {
  const am = Number(amount || 0).toFixed(2);
  const pn = encodeURIComponent(payeeName || "");
  const tn = encodeURIComponent(note || "");
  const pa = String(upiId || "").trim();
  const amountParam = includeAmount ? `&am=${am}` : "";
  return `upi://pay?pa=${pa}&pn=${pn}${amountParam}&cu=INR&tn=${tn}`;
}

export const AGC_UPI_ID = "dk835031-4@oksbi";
export const AGC_PAYEE_NAME = "Shri Balaji Transport";
