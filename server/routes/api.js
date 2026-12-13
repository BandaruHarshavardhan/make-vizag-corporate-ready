import { Router } from "express";
import { isDBConnected } from "../config/db.js";
import SiteConfig from "../models/SiteConfig.js";
import TeamMember from "../models/TeamMember.js";
import Event from "../models/Event.js";
import Initiative from "../models/Initiative.js";
import {
  authenticSiteConfig,
  authenticTeam,
  authenticEvents,
  authenticInitiatives
} from "../seed/authenticData.js";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({
    ok: true,
    database: isDBConnected() ? "mongodb" : "fallback-memory"
  });
});

router.get("/site-config", async (_req, res, next) => {
  try {
    if (isDBConnected()) {
      const doc = await SiteConfig.findOne({ key: "primary" }).lean();
      if (doc?.data) return res.json(doc.data);
    }
    res.json(authenticSiteConfig);
  } catch (err) {
    next(err);
  }
});

router.get("/team", async (_req, res, next) => {
  try {
    if (isDBConnected()) {
      const members = await TeamMember.find({}).sort({ isHead: -1, createdAt: 1 }).lean();
      return res.json(members);
    }
    res.json(authenticTeam);
  } catch (err) {
    next(err);
  }
});

router.get("/team/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    if (isDBConnected()) {
      const member = await TeamMember.findOne({ id }).lean();
      if (!member) return res.status(404).json({ error: "Member not found" });
      return res.json(member);
    }
    const member = authenticTeam.find((m) => m.id === id);
    if (!member) return res.status(404).json({ error: "Member not found" });
    res.json(member);
  } catch (err) {
    next(err);
  }
});

router.get("/events", async (_req, res, next) => {
  try {
    if (isDBConnected()) {
      const events = await Event.find({}).sort({ createdAt: 1 }).lean();
      return res.json(events);
    }
    res.json(authenticEvents);
  } catch (err) {
    next(err);
  }
});

router.get("/initiatives", async (_req, res, next) => {
  try {
    if (isDBConnected()) {
      const initiatives = await Initiative.find({}).sort({ createdAt: 1 }).lean();
      return res.json(initiatives);
    }
    res.json(authenticInitiatives);
  } catch (err) {
    next(err);
  }
});

export default router;
