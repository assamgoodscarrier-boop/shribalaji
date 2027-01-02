const LEGACY_BOOKING_FIELDS = [
  "dimensions",
  "dimensionLength",
  "dimensionWidth",
  "dimensionHeight",
  "dimensionUnit",
  "dimensionPieces",
  "volumetricWeight",
  "cubicFeet",
  "cbm",
  "privateMark",
  "private_mark",
  "marking",
];

export function stripLegacyBookingFields(record) {
  if (!record || typeof record !== "object") return record;
  const clean = { ...record };
  for (const field of LEGACY_BOOKING_FIELDS) delete clean[field];

  if (clean.goods && typeof clean.goods === "object" && !Array.isArray(clean.goods)) {
    clean.goods = { ...clean.goods };
    for (const field of LEGACY_BOOKING_FIELDS) delete clean.goods[field];
  }

  return clean;
}

export function serializeBooking(doc) {
  if (!doc) return null;
  const source = typeof doc.toObject === "function" ? doc.toObject() : doc;
  const booking = stripLegacyBookingFields(source);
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
