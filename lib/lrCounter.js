import Counter from "@/models/Counter";
import Booking from "@/models/Booking";

export const LR_COUNTER_KEY = "lr_number";
export const FIRST_LR_NUMBER = 21000001;
export const MAX_LR_NUMBER = 21999999;

async function ensureLrCounter() {
  const lastBooking = await Booking.findOne({ lrNumber: /^21\d{6}$/ })
    .sort({ lrNumber: -1 })
    .select("lrNumber")
    .lean();
  const lastAssigned = Number(lastBooking?.lrNumber || FIRST_LR_NUMBER - 1);
  const minimumValue = Math.max(FIRST_LR_NUMBER - 1, lastAssigned);

  try {
    await Counter.updateOne(
      { key: LR_COUNTER_KEY },
      { $setOnInsert: { value: FIRST_LR_NUMBER - 1 } },
      { upsert: true },
    );
  } catch (error) {
    if (error?.code !== 11000) throw error;
  }

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const counter = await Counter.findOne({ key: LR_COUNTER_KEY }).select("value").lean();
    if (!counter) throw new Error("Unable to initialize LR number counter.");

    const value = Number(counter.value);
    const isOutOfRange =
      !Number.isSafeInteger(value) ||
      value < FIRST_LR_NUMBER - 1 ||
      value > MAX_LR_NUMBER;

    if (!isOutOfRange && value >= minimumValue) return counter;

    const updated = await Counter.updateOne(
      { key: LR_COUNTER_KEY, value: counter.value },
      { $set: { value: minimumValue } },
    );
    if (updated.matchedCount > 0) continue;
  }

  throw new Error("Unable to migrate LR number counter.");
}

export async function getNextLrNumber() {
  await ensureLrCounter();

  const updated = await Counter.findOneAndUpdate(
    { key: LR_COUNTER_KEY, value: { $lt: MAX_LR_NUMBER } },
    { $inc: { value: 1 } },
    { new: true },
  );

  if (!updated) {
    throw new Error("LR number range exhausted. Please contact admin.");
  }

  return String(updated.value).padStart(8, "0");
}

export async function peekNextLrNumber() {
  const counter = await ensureLrCounter();
  if (counter.value >= MAX_LR_NUMBER) {
    throw new Error("LR number range exhausted. Please contact admin.");
  }
  return String(counter.value + 1).padStart(8, "0");
}
