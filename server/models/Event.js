import mongoose from "mongoose";

const EventSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    status: { type: String, enum: ["upcoming", "past"], required: true },
    title: { type: String, required: true },
    date: { type: String, required: true },
    location: { type: String, required: true },
    isOnline: { type: Boolean, default: false },
    poster: { type: String, default: "" },
    description: { type: String, required: true },
    registrationUrl: { type: String, default: "" },
    gallery: [{ type: String }]
  },
  { timestamps: true }
);

export default mongoose.model("Event", EventSchema);
