
import mongoose from "mongoose";

import User from "../models/user.model.js";
import Message from "../models/message.model.js";
import Conversation from "../models/conversation.model.js";
import cloudinary from "../lib/cloudinary.js";
import { io, getUserSocketIds } from "../lib/socket.js";

export const getUsersForSidebar = async (req, res) => {
    try {
        const loggedInUserId = req.user._id;

        const filteredUsers = await User.find({
            _id: { $ne: loggedInUserId },
        }).select("fullName email profilePic");

        res.status(200).json(filteredUsers);
    } catch (error) {
        console.error("Error in getUsersForSidebar:", error.message);

        res.status(500).json({
            message: "Internal server error",
        });
    }
};

export const getMessages = async (req, res) => {
    try {
        const { id: conversationId } = req.params;
        const userId = req.user._id;

        if (!mongoose.isValidObjectId(conversationId)) {
            return res.status(400).json({
                message: "Invalid conversation ID.",
            });
        }

        // Verify that the requesting user belongs to this conversation.
        const conversation = await Conversation.findOne({
            _id: conversationId,
            participants: userId,
        });

        if (!conversation) {
            return res.status(404).json({
                message: "Conversation not found.",
            });
        }

        const messages = await Message.find({
            conversationId,
        })
            .populate("senderId", "fullName profilePic")
            .sort({ createdAt: 1 });

        res.status(200).json(messages);
    } catch (error) {
        console.error("Error in getMessages:", error.message);

        res.status(500).json({
            message: "Internal server error",
        });
    }
};

export const sendMessage = async (req, res) => {
    try {
        const { id: conversationId } = req.params;
        const { text, image } = req.body;
        const senderId = req.user._id;

        if (!mongoose.isValidObjectId(conversationId)) {
            return res.status(400).json({
                message: "Invalid conversation ID.",
            });
        }

        const messageText =
            typeof text === "string" ? text.trim() : "";

        // Validate message content.
        if (!messageText && !image) {
            return res.status(400).json({
                message: "A message must contain text or an image.",
            });
        }

        if (messageText.length > 10000) {
            return res.status(400).json({
                message: "Message cannot exceed 10,000 characters.",
            });
        }

        // Verify conversation membership.
        const conversation = await Conversation.findOne({
            _id: conversationId,
            participants: senderId,
        });

        if (!conversation) {
            return res.status(404).json({
                message: "Conversation not found.",
            });
        }

        let imageUrl = "";

        // Upload image if one was provided.
        if (image) {
            if (
                typeof image !== "string" ||
                !/^data:image\/(jpeg|jpg|png|gif|webp);base64,/i.test(image)
            ) {
                return res.status(400).json({
                    message: "Invalid image format.",
                });
            }

            if (image.length > 7 * 1024 * 1024) {
                return res.status(400).json({
                    message: "Image is too large.",
                });
            }

            const uploadResponse = await cloudinary.uploader.upload(
                image,
                {
                    resource_type: "image",
                }
            );

            imageUrl = uploadResponse.secure_url;
        }

        // Create the message.
        const newMessage = new Message({
            conversationId,
            senderId,
            text: messageText,
            image: imageUrl,
        });

        await newMessage.save();

        // Update the conversation's latest message.
        conversation.lastMessage = newMessage._id;
        conversation.lastMessageAt = newMessage.createdAt;

        await conversation.save();

        // Include sender information in the response.
        await newMessage.populate(
            "senderId",
            "fullName profilePic"
        );

        // Deliver the message to every connected device
        // belonging to every conversation participant.
        for (const participantId of conversation.participants) {
            const socketIds = getUserSocketIds(participantId);

            for (const socketId of socketIds) {
                io.to(socketId).emit("newMessage", newMessage);
            }
        }

        res.status(201).json(newMessage);
    } catch (error) {
        console.error("Error in sendMessage:", error.message);

        res.status(500).json({
            message: "Internal server error",
        });
    }
};