import express from "express";
import Policy from "../models/Policy.js";
import { verifyAdmin } from "../middleware/auth.js";

const router = express.Router();

// GET all policies
router.get("/", async (req, res) => {
  try {
    const policies = await Policy.find();
    res.json(policies);
  } catch (err) {
    res.status(500).json(err);
  }
});

// CREATE policy (ADMIN only)
router.post("/", verifyAdmin, async (req, res) => {
  try {
    const policy = new Policy(req.body);
    await policy.save();
    res.status(201).json(policy);
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;
