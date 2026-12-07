
import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema(
    {
        type: {
            type: String,
            enum: ["direct", "group"],
            default: "direct",
            required: true,
        },

        participants: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true,
            },
        ],

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        name: {
            type: String,
            trim: true,
            required: function () {
                return this.type === "group";
            },
            maxlength: 60,
        },

        groupImage: {
            type: String,
            default: "",
        },

        admins: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            },
        ],

        directKey: {
            type: String,
            required: function () {
                return this.type === "direct";
            },
        },

        lastMessage: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Message",
            default: null,
        },

        lastMessageAt: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

// Validate participant count.
conversationSchema.path("participants").validate(
    function (participants) {
        if (!Array.isArray(participants)) return false;

        if (this.type === "direct") {
            return participants.length === 2;
        }

        return participants.length >= 2;
    },
    "Direct conversations require exactly two participants, while groups require at least two."
);

// Prevent duplicate participants.
conversationSchema.path("participants").validate(
    function (participants) {
        const participantIds = participants.map((id) => id.toString());

        return new Set(participantIds).size === participantIds.length;
    },
    "A conversation cannot contain duplicate participants."
);

// Prevent duplicate direct conversations between the same users.
conversationSchema.index(
    { directKey: 1 },
    {
        unique: true,
        partialFilterExpression: {
            type: "direct",
            directKey: { $type: "string" },
        },
    }
);

// Find conversations belonging to a user.
conversationSchema.index({
    participants: 1,
    lastMessageAt: -1,
});

const Conversation = mongoose.model(
    "Conversation",
    conversationSchema
);

export default Conversation;