
import mongoose from "mongoose";

import User from "../models/user.model.js";
import Conversation from "../models/conversation.model.js";

export const getConversations = async (req, res) => {
    try {
        const userId = req.user._id;

        const conversations = await Conversation.find({
            participants: userId,
        })
            .populate("participants", "fullName profilePic")
            .populate({
                path: "lastMessage",
                populate: {
                    path: "senderId",
                    select: "fullName profilePic",
                },
            })
            .sort({ lastMessageAt: -1, updatedAt: -1 });

        res.status(200).json(conversations);
    } catch (error) {
        console.error("Error in getConversations:", error.message);

        res.status(500).json({
            message: "Internal server error",
        });
    }
};

export const createDirectConversation = async (req, res) => {
    try {
        const currentUserId = req.user._id.toString();
        const { userId } = req.body;

        if (
            typeof userId !== "string" ||
            !mongoose.isValidObjectId(userId)
        ) {
            return res.status(400).json({
                message: "A valid user ID is required.",
            });
        }

        if (currentUserId === userId) {
            return res.status(400).json({
                message: "You cannot create a conversation with yourself.",
            });
        }

        const otherUser = await User.findById(userId).select("_id");

        if (!otherUser) {
            return res.status(404).json({
                message: "User not found.",
            });
        }

        // Generate the same key regardless of who starts the conversation.
        const directKey = [currentUserId, userId]
            .sort()
            .join("_");

        let conversation = await Conversation.findOne({
            type: "direct",
            directKey,
        });

        if (!conversation) {
            try {
                conversation = await Conversation.create({
                    type: "direct",
                    participants: [currentUserId, userId],
                    createdBy: currentUserId,
                    directKey,
                });
            } catch (error) {
                // Handle simultaneous requests creating the same conversation.
                if (error.code !== 11000) {
                    throw error;
                }

                conversation = await Conversation.findOne({
                    type: "direct",
                    directKey,
                });

                if (!conversation) {
                    throw error;
                }
            }
        }

        await conversation.populate(
            "participants",
            "fullName profilePic"
        );

        res.status(200).json(conversation);
    } catch (error) {
        console.error(
            "Error in createDirectConversation:",
            error.message
        );

        res.status(500).json({
            message: "Internal server error",
        });
    }
};

export const createGroupConversation = async (req, res) => {
    try {
        const { name, participants, groupImage } = req.body;
        const currentUserId = req.user._id.toString();

        // Validate group name.
        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                message: "Group name is required.",
            });
        }

        const trimmedName = name.trim();

        if (trimmedName.length > 60) {
            return res.status(400).json({
                message: "Group name cannot exceed 60 characters.",
            });
        }

        // Validate participants.
        if (!Array.isArray(participants)) {
            return res.status(400).json({
                message: "Participants must be an array.",
            });
        }

        if (participants.length > 99) {
            return res.status(400).json({
                message: "A group cannot contain more than 100 members.",
            });
        }

        if (
            participants.some(
                (id) => typeof id !== "string" ||
                    !mongoose.isValidObjectId(id)
            )
        ) {
            return res.status(400).json({
                message: "One or more participant IDs are invalid.",
            });
        }

        // Include the creator automatically and remove duplicate IDs.
        const participantIds = [
            ...new Set([
                currentUserId,
                ...participants,
            ]),
        ];

        if (participantIds.length < 2) {
            return res.status(400).json({
                message: "A group must have at least two participants.",
            });
        }

        const users = await User.find({
            _id: { $in: participantIds },
        }).select("_id");

        if (users.length !== participantIds.length) {
            return res.status(404).json({
                message: "One or more participants were not found.",
            });
        }

        // Validate optional group image.
        if (
            groupImage !== undefined &&
            typeof groupImage !== "string"
        ) {
            return res.status(400).json({
                message: "Invalid group image.",
            });
        }

        const conversation = await Conversation.create({
            type: "group",
            name: trimmedName,
            groupImage: groupImage || "",
            participants: participantIds,
            createdBy: currentUserId,
            admins: [currentUserId],
        });

        await conversation.populate(
            "participants",
            "fullName profilePic"
        );

        res.status(201).json(conversation);
    } catch (error) {
        console.error(
            "Error in createGroupConversation:",
            error.message
        );

        res.status(500).json({
            message: "Internal server error",
        });
    }
};