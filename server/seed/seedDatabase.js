import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import SiteConfig from "../models/SiteConfig.js";
import TeamMember from "../models/TeamMember.js";
import Event from "../models/Event.js";
import Initiative from "../models/Initiative.js";
import {
  authenticSiteConfig,
  authenticTeam,
  authenticEvents,
  authenticInitiatives
} from "./authenticData.js";

async function runSeed() {
  const connected = await connectDB();
  if (!connected) {
    console.error("[MVCR] Cannot seed: MongoDB is not connected. Set MONGODB_URI in server/.env");
    process.exit(1);
  }

  await SiteConfig.findOneAndUpdate(
    { key: "primary" },
    { key: "primary", data: authenticSiteConfig },
    { upsert: true, new: true }
  );

  await TeamMember.deleteMany({});
  if (authenticTeam.length) await TeamMember.insertMany(authenticTeam);

  await Event.deleteMany({});
  if (authenticEvents.length) await Event.insertMany(authenticEvents);

  await Initiative.deleteMany({});
  if (authenticInitiatives.length) await Initiative.insertMany(authenticInitiatives);

  console.log("[MVCR] MongoDB seeded successfully with authentic MVCR data.");
  await mongoose.disconnect();
}

runSeed().catch((err) => {
  console.error("[MVCR] Seed failed:", err);
  process.exit(1);
});
