import mongoose from "mongoose";

const GodownDirectorySchema = new mongoose.Schema(
  {
    destinationKey: { type: String, required: true, unique: true },
    pincode: { type: String, default: "" },
    destination: { type: String, default: "" },
    godownAddress: { type: String, default: "" },
    godownMobile: { type: String, default: "" },
  },
  { timestamps: true },
);

export default mongoose.models.GodownDirectory
  || mongoose.model("GodownDirectory", GodownDirectorySchema);
