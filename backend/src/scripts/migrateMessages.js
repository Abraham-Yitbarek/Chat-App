
import "dotenv/config";

import mongoose from "mongoose";

import { connectDB } from "../lib/db.js";
import Message from "../models/message.model.js";
import Conversation from "../models/conversation.model.js";

const migrateMessages = async () => {
    try {
        await connectDB();

        console.log("Starting message migration...");

        // Find old messages that have not been assigned to conversations.
        const oldMessages = await Message.find({
            $or: [
                { conversationId: { $exists: false } },
                { conversationId: null },
            ],
            senderId: { $exists: true },
            recieverId: { $exists: true },
        }).sort({ createdAt: 1 });

        if (oldMessages.length === 0) {
            console.log("No legacy messages found.");
            return;
        }

        // Group messages by their two participants.
        const conversationGroups = new Map();

        for (const message of oldMessages) {
            const senderId = message.senderId.toString();
            const receiverId = message.recieverId.toString();

            const participantIds = [senderId, receiverId].sort();
            const directKey = participantIds.join("_");

            if (!conversationGroups.has(directKey)) {
                conversationGroups.set(directKey, {
                    directKey,
                    participants: participantIds,
                    messages: [],
                });
            }

            conversationGroups.get(directKey).messages.push(message);
        }

        let migratedCount = 0;

        for (const group of conversationGroups.values()) {
            const [firstMessage] = group.messages;
            const latestMessage = group.messages[group.messages.length - 1];

            // Reuse an existing direct conversation if one exists.
            let conversation = await Conversation.findOne({
                type: "direct",
                directKey: group.directKey,
            });

            if (!conversation) {
                conversation = await Conversation.create({
                    type: "direct",
                    participants: group.participants,
                    createdBy: firstMessage.senderId,
                    directKey: group.directKey,
                    lastMessage: latestMessage._id,
                    lastMessageAt: latestMessage.createdAt,
                });
            }

            // Attach legacy messages without changing their content.
            const result = await Message.updateMany(
                {
                    _id: {
                        $in: group.messages.map((message) => message._id),
                    },
                    $or: [
                        { conversationId: { $exists: false } },
                        { conversationId: null },
                    ],
                },
                {
                    $set: {
                        conversationId: conversation._id,
                    },
                }
            );

            migratedCount += result.modifiedCount;

            // Refresh the conversation's latest message information.
            const latestConversationMessage = await Message.findOne({
                conversationId: conversation._id,
            }).sort({ createdAt: -1 });

            if (latestConversationMessage) {
                conversation.lastMessage = latestConversationMessage._id;
                conversation.lastMessageAt = latestConversationMessage.createdAt;

                await conversation.save();
            }
        }

        console.log(`Migration completed. ${migratedCount} messages migrated.`);
    } catch (error) {
        console.error("Message migration failed:", error);
        throw error;
    } finally {
        await mongoose.disconnect();
    }
};

migrateMessages().catch(() => {
    process.exitCode = 1;
});