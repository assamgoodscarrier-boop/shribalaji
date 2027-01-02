import GodownDirectory from "@/models/GodownDirectory";

const normalizePincode = (value) => {
  const digits = String(value || "").replace(/\D/g, "");
  return /^\d{6}$/.test(digits) ? digits : "";
};

const normalizeDestination = (value) => String(value || "")
  .trim()
  .split(",")[0]
  .trim()
  .replace(/\s+/g, " ")
  .toLowerCase();

export function godownDestinationKey({ pincode, destination }) {
  const normalizedPincode = normalizePincode(pincode);
  if (normalizedPincode) return `pin:${normalizedPincode}`;

  const normalizedStation = normalizeDestination(destination);
  return normalizedStation ? `station:${normalizedStation}` : "";
}

export async function findGodownDetails({ pincode, destination }) {
  const pin = normalizePincode(pincode);
  const destinationKey = godownDestinationKey({ pincode: pin, destination });
  if (destinationKey) {
    const exact = await GodownDirectory.findOne({ destinationKey }).lean();
    if (exact) return exact;
  }

  if (pin && destination) {
    const stationKey = godownDestinationKey({ destination });
    if (stationKey) return GodownDirectory.findOne({ destinationKey: stationKey }).lean();
  }
  return null;
}

export async function learnGodownDetails(body) {
  if (body?.deliveryType !== "godown") return null;

  const pincode = normalizePincode(body?.consignee?.pincode);
  const destination = String(
    body?.route?.deliveryBranch || body?.route?.toStation || body?.consignee?.city || "",
  ).trim();
  const destinationKey = godownDestinationKey({ pincode, destination });
  const godownAddress = String(body?.godownAddress || body?.route?.godownAddress || "").trim();
  const godownMobile = String(body?.godownMobile || body?.route?.godownMobile || "").trim();

  if (!destinationKey || (!godownAddress && !godownMobile)) return null;

  return GodownDirectory.findOneAndUpdate(
    { destinationKey },
    {
      $set: {
        pincode,
        destination,
        ...(godownAddress ? { godownAddress } : {}),
        ...(godownMobile ? { godownMobile } : {}),
      },
      $setOnInsert: {
        ...(!godownAddress ? { godownAddress: "" } : {}),
        ...(!godownMobile ? { godownMobile: "" } : {}),
      },
    },
    { new: true, upsert: true, setDefaultsOnInsert: true },
  );
}
