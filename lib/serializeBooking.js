export function serializeBooking(doc) {
  if (!doc) return null;
  const booking = { ...doc };
  if (booking._id) {
    booking.id = String(booking._id);
    delete booking._id;
  }
  delete booking.__v;
  return booking;
}

export const FIRST_LR_NUMBER = 21000001;
const MAX_LR_NUMBER = 21999999;

export async function getNextLrNumber(Booking) {
  const lastBooking = await Booking.findOne({ lrNumber: /^21\d{6}$/ })
    .sort({ lrNumber: -1 })
    .select("lrNumber")
    .lean();

  if (!lastBooking?.lrNumber) {
    return String(FIRST_LR_NUMBER);
  }

  const next = Number(lastBooking.lrNumber) + 1;
  if (next > MAX_LR_NUMBER) {
    throw new Error("LR number range exhausted. Please contact admin.");
  }
  return String(next).padStart(8, "0");
}
