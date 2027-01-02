import mongoose from "mongoose";
import Rate from "@/models/Rate";
import { todayIsoDate } from "@/lib/rateService";

const escapeRegex = (value) => String(value || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export async function learnBookingRate(body, userId) {
  const manualRateEntered = body?.manualRateEntered === true || body?.rateSource === "manual";
  const customerName = String(body?.consignor?.name || "").trim();
  const fromBranch = String(body?.route?.bookingBranch || "").trim();
  const toBranch = String(body?.route?.deliveryBranch || "").trim();
  const toStation = String(body?.route?.toStation || toBranch).trim();
  const rawRateType = String(body?.rateType || "Per Kg").trim();
  const rateTypeKey = rawRateType.toLowerCase().replace(/[\s_-]/g, "");
  const rateType = rateTypeKey === "perkg"
    ? "Per Kg"
    : rateTypeKey === "perpackage"
      ? "Per Package"
      : rateTypeKey === "fixed"
        ? "Fixed"
        : rawRateType;
  const rateValue = Number(body?.manualRateValue ?? body?.unitRate);

  if (
    !manualRateEntered
    || !customerName
    || !fromBranch
    || !toBranch
    || !toStation
    || !["Per Kg", "Per Package", "Fixed"].includes(rateType)
    || !Number.isFinite(rateValue)
    || rateValue <= 0
  ) {
    return null;
  }

  const customerId = String(
    body?.rateCustomerId || body?.consignor?.rateCustomerId || "",
  ).trim();
  const customerNameFilter = {
    customerName: { $regex: `^${escapeRegex(customerName)}$`, $options: "i" },
  };
  const customerFilter = customerId
    ? {
      $or: [
        { customerId },
        { customerId: { $in: ["", null] }, ...customerNameFilter },
      ],
    }
    : customerNameFilter;

  return Rate.findOneAndUpdate(
    {
      ...customerFilter,
      fromBranch,
      toBranch,
      rateType,
      generalRate: false,
    },
    {
      $set: {
        ...(customerId ? { customerId } : {}),
        customerName,
        fromBranch,
        fromBranchName: fromBranch,
        toBranch,
        toBranchName: toBranch,
        toStation,
        generalRate: false,
        rate: rateValue,
        rateType,
        effectiveFrom: todayIsoDate(),
        status: "Active",
      },
      $setOnInsert: {
        ...(!customerId ? { customerId: "" } : {}),
        minFreight: 0,
        godownAddress: "",
        godownMobile: "",
        ...(userId && mongoose.Types.ObjectId.isValid(String(userId))
          ? { createdBy: userId }
          : {}),
      },
    },
    { new: true, upsert: true, setDefaultsOnInsert: true },
  );
}
