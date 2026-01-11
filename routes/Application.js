import express from "express";
import Application from "../models/Application.js";
import { verifyToken, verifyAdmin } from "../middleware/auth.js";

const router = express.Router();

/* ===============================
   1️⃣ USER → Apply Policy
================================ */
router.post("/", verifyToken, async (req, res) => {
  try {
    const { policyId } = req.body;

    if (!policyId) {
      return res.status(400).json({ message: "policyId required" });
    }

    // ❌ Prevent duplicate apply
    const alreadyApplied = await Application.findOne({
      userId: req.user.id,
      policyId
    });

    if (alreadyApplied) {
      return res.status(400).json({ message: "Already applied for this policy" });
    }

    const application = new Application({
      userId: req.user.id,
      policyId
    });

    await application.save();
    res.status(201).json(application);

  } catch (err) {
    res.status(500).json(err);
  }
});

/* ===============================
   2️⃣ USER → View Own Applications
================================ */
router.get("/user/:id", verifyToken, async (req, res) => {
  if (req.user.id !== req.params.id && req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied" });
  }

  try {
    const apps = await Application.find({ userId: req.params.id })
      .populate("policyId");
    res.json(apps);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* ===============================
   3️⃣ ADMIN → View All Applications
================================ */
router.get("/", verifyAdmin, async (req, res) => {
  try {
    const apps = await Application.find()
      .populate("userId")
      .populate("policyId");
    res.json(apps);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* ===============================
   4️⃣ ADMIN → Update Status
================================ */
router.put("/:id", verifyAdmin, async (req, res) => {
  try {
    const { status } = req.body;

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const updated = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;
