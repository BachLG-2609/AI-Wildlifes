import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";

import {
  register,
  login,
  changePassword,
  logout,
} from "../controllers/authController.js";

const router = Router();

// Public
router.post("/register", register);
router.post("/login", login);

// Protected
router.put("/change-password", protect, changePassword);
router.post("/logout", protect, logout);

export default router;
