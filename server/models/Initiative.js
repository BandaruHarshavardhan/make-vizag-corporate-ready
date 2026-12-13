import mongoose from "mongoose";

const InitiativeSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, default: "" },
    linkLabel: { type: String, default: "" },
    linkHref: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("Initiative", InitiativeSchema);
