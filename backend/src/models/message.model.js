
import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
    {
        // Conversation relationship for direct and group messages.
        // Optional for compatibility with existing messages.
        conversationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Conversation",
            required: false,
        },

        senderId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        // Legacy field retained for existing messages.
        recieverId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: false,
        },

        text: {
            type: String,
            trim: true,
            default: "",
            maxlength: 10000,
        },

        image: {
            type: String,
            default: "",
        },
    },
    {
        timestamps: true,
    }
);

// Validate that a new message contains text or an image.
messageSchema.pre("validate", function () {
    const hasText =
        typeof this.text === "string" && this.text.trim().length > 0;

    const hasImage =
        typeof this.image === "string" && this.image.trim().length > 0;

    if (!hasText && !hasImage) {
        this.invalidate(
            "text",
            "A message must contain text or an image."
        );
    }
});

// Efficiently retrieve messages in chronological order.
messageSchema.index({
    conversationId: 1,
    createdAt: 1,
});

const Message = mongoose.model("Message", messageSchema);

export default Message;