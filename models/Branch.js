import mongoose from "mongoose";
import schemaOptions from "@/lib/schemaOptions";

const BranchSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, trim: true, uppercase: true, unique: true },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    city: { type: String, required: true, trim: true },
    state: { type: String, trim: true },
    address: { type: String, trim: true },
    manager: { type: String, trim: true },
    mobile: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  schemaOptions,
);

BranchSchema.index({ status: 1 });

const Branch = mongoose.models.Branch || mongoose.model("Branch", BranchSchema);

export default Branch;
