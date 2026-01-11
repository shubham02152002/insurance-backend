import express from "express";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// Protected route example
router.get("/profile", verifyToken, (req, res) => {
  res.status(200).json({
    message: "Protected route accessed",
    user: req.user,
  });
});

export default router;
