export function buildUpiUrl({ upiId, payeeName, amount, note, includeAmount = true }) {
  const total = Number(amount);
  const hasAmount = includeAmount && Number.isFinite(total) && total > 0;
  const pn = encodeURIComponent(payeeName || "");
  const tn = encodeURIComponent(note || "");
  const pa = String(upiId || "").trim();
  const params = [`pa=${pa}`, `pn=${pn}`, "cu=INR"];
  if (hasAmount) {
    params.push(`am=${total.toFixed(2)}`, `tn=${tn}`);
  }
  return `upi://pay?${params.join("&")}`;
}

export const AGC_UPI_ID = "dk835031-4@oksbi";
export const AGC_PAYEE_NAME = "Shri Balaji Transport";
