
import express from "express";

import { protectRoute } from "../middleware/auth.middleware.js";

import {
    getConversations,
    createDirectConversation,
    createGroupConversation,
} from "../controllers/conversation.controller.js";

const router = express.Router();

// Get all conversations for the logged-in user
router.get("/", protectRoute, getConversations);

// Find or create a direct conversation
router.post("/direct", protectRoute, createDirectConversation);

// Create a group conversation
router.post("/group", protectRoute, createGroupConversation);

export default router;