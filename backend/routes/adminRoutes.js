import { Router } from "express";

import { protect, requireRole } from "../middleware/authMiddleware.js";

import {
  getAllUsers,
  getUserById,
  updateUserRole,
  deleteUser,
} from "../controllers/adminController.js";

const router = Router();

// Chỉ Admin mới được truy cập
router.use(protect);
router.use(requireRole("Admin"));

// User Management
router.get("/users", getAllUsers);

router.get("/users/:id", getUserById);

router.patch("/users/:id/role", updateUserRole);

router.delete("/users/:id", deleteUser);

export default router;
