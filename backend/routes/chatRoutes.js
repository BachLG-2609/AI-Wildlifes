import express from "express";
import chatController from "../controllers/chatController.js";
import upload from "../middleware/uploadMiddleware.js";
import { protect } from "../middleware/authMiddleware.js"; // 1. Import protect

const router = express.Router();

// 2. Yêu cầu đăng nhập (xác thực JWT) cho tất cả các API chat
router.use(protect);

router.post("/session", chatController.startSession);
router.get("/sessions", chatController.getUserSessions);
router.get("/session/:sessionId", chatController.getSessionMessages);
router.post("/message", chatController.sendMessage);
router.post(
  "/message-with-image",
  upload.single("image"),
  chatController.sendMessageWithImage,
);
router.delete("/session/:sessionId", chatController.deleteSession);

export default router;
