import mongoose from "mongoose";

const SiteConfigSchema = new mongoose.Schema(
  {
    key: { type: String, default: "primary", unique: true },
    data: { type: mongoose.Schema.Types.Mixed, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("SiteConfig", SiteConfigSchema);
