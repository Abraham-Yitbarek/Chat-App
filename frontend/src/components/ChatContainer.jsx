
import { useEffect, useRef, useState } from "react";
import { useChatStore } from "../store/useChatStore.js";
import { useSocketStore } from "../store/useSocketStore.js";
import { useAuthStore } from "../store/useAuthStore.js";
import { Send, Image, X, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
];

const ChatContainer = () => {
    const [text, setText] = useState("");
    const [imagePreview, setImagePreview] = useState(null);

    const fileInputRef = useRef(null);
    const messageEndRef = useRef(null);
    const readerRef = useRef(null);

    const {
        selectedConversation,
        messages,
        getMessages,
        sendMessage,
        isMessageLoading,
        isSendingMessage,
    } = useChatStore();

    const { onlineUsers } = useSocketStore();
    const { authUser } = useAuthStore();

    const otherParticipant = selectedConversation?.participants?.find(
        (participant) => participant._id !== authUser?._id
    );

    const isGroup = selectedConversation?.type === "group";

    const conversationName = isGroup
        ? selectedConversation?.name
        : otherParticipant?.fullName || "Unknown user";

    const conversationImage = isGroup
        ? selectedConversation?.groupImage || "/avatar.png"
        : otherParticipant?.profilePic || "/avatar.png";

    const isOnline =
        !isGroup && onlineUsers.includes(otherParticipant?._id);

    // Load messages and reset input when switching conversations.
    useEffect(() => {
        if (!selectedConversation?._id) return;

        setText("");
        setImagePreview(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }

        readerRef.current?.abort();
        readerRef.current = null;

        getMessages(selectedConversation._id);

        return () => {
            readerRef.current?.abort();
            readerRef.current = null;
        };
    }, [selectedConversation?._id, getMessages]);

    // Automatically scroll to the latest message.
    useEffect(() => {
        messageEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages]);

    // Read and validate an image.
    const handleImageChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
            toast.error(
                "Only JPEG, PNG, GIF, and WebP images are supported."
            );

            event.target.value = "";
            return;
        }

        if (file.size > MAX_IMAGE_SIZE) {
            toast.error("Image size must be less than 5MB.");

            event.target.value = "";
            return;
        }

        readerRef.current?.abort();

        const reader = new FileReader();

        readerRef.current = reader;

        reader.onload = () => {
            if (
                readerRef.current === reader &&
                typeof reader.result === "string"
            ) {
                setImagePreview(reader.result);
            }
        };

        reader.onerror = () => {
            if (readerRef.current === reader) {
                toast.error("Failed to read the selected image.");
                readerRef.current = null;
            }
        };

        reader.onabort = () => {
            if (readerRef.current === reader) {
                readerRef.current = null;
            }
        };

        reader.readAsDataURL(file);

        event.target.value = "";
    };

    // Remove the selected image.
    const removeImage = () => {
        readerRef.current?.abort();
        readerRef.current = null;

        setImagePreview(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    // Send a text or image message.
    const handleSendMessage = async (event) => {
        event.preventDefault();

        if (!text.trim() && !imagePreview) return;

        const conversationId = selectedConversation?._id;

        const messageData = {
            text: text.trim(),
            image: imagePreview,
        };

        const sentMessage = await sendMessage(messageData);

        if (
            sentMessage &&
            useChatStore.getState().selectedConversation?._id === conversationId
        ) {
            setText("");
            setImagePreview(null);

            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        }
    };

    return (
        <div className="flex-1 flex flex-col overflow-hidden">
            {/* Conversation header */}
            <div className="p-4 border-b border-base-300 flex items-center gap-3">
                <div className="relative">
                    <img
                        src={conversationImage}
                        alt={conversationName}
                        className="size-10 rounded-full object-cover"
                    />

                    {isOnline && (
                        <span className="absolute bottom-0 right-0 size-3 bg-green-500 rounded-full ring-2 ring-base-100" />
                    )}
                </div>

                <div className="flex-1 min-w-0">
                    <h2 className="font-semibold truncate">
                        {conversationName}
                    </h2>

                    <p className="text-sm text-zinc-400">
                        {isGroup
                            ? `${selectedConversation.participants?.length || 0} members`
                            : isOnline
                                ? "Online"
                                : "Offline"}
                    </p>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {isMessageLoading ? (
                    <div className="flex justify-center items-center h-full">
                        <Loader2 className="size-8 animate-spin" />
                    </div>
                ) : messages.length === 0 ? (
                    <div className="flex flex-col justify-center items-center h-full text-center">
                        <div className="size-16 rounded-full bg-base-200 flex items-center justify-center mb-3">
                            <Send className="size-7 text-zinc-400" />
                        </div>

                        <h3 className="font-semibold">
                            Start the conversation
                        </h3>

                        <p className="text-sm text-zinc-400 mt-1">
                            Send your first message below.
                        </p>
                    </div>
                ) : (
                    messages.map((message) => {
                        const isOwnMessage =
                            message.senderId?._id === authUser?._id ||
                            message.senderId === authUser?._id;

                        return (
                            <div
                                key={message._id}
                                className={`flex ${
                                    isOwnMessage
                                        ? "justify-end"
                                        : "justify-start"
                                }`}
                            >
                                <div
                                    className={`max-w-[75%] rounded-2xl p-3 ${
                                        isOwnMessage
                                            ? "bg-primary text-primary-content"
                                            : "bg-base-200"
                                    }`}
                                >
                                    {!isOwnMessage && isGroup && (
                                        <p className="text-xs font-semibold mb-1 opacity-70">
                                            {message.senderId?.fullName || "Member"}
                                        </p>
                                    )}

                                    {message.image && (
                                        <img
                                            src={message.image}
                                            alt="Message attachment"
                                            className="max-w-full max-h-72 rounded-lg mb-2 object-contain"
                                        />
                                    )}

                                    {message.text && (
                                        <p className="whitespace-pre-wrap break-words">
                                            {message.text}
                                        </p>
                                    )}

                                    <p className="text-[10px] opacity-60 text-right mt-1">
                                        {message.createdAt
                                            ? new Date(
                                                message.createdAt
                                            ).toLocaleTimeString([], {
                                                hour: "2-digit",
                                                minute: "2-digit",
                                            })
                                            : ""}
                                    </p>
                                </div>
                            </div>
                        );
                    })
                )}

                <div ref={messageEndRef} />
            </div>

            {/* Image preview */}
            {imagePreview && (
                <div className="px-4 pt-3">
                    <div className="relative inline-block">
                        <img
                            src={imagePreview}
                            alt="Selected attachment"
                            className="h-24 w-24 rounded-lg object-cover border border-base-300"
                        />

                        <button
                            type="button"
                            onClick={removeImage}
                            className="absolute -top-2 -right-2 size-6 rounded-full bg-base-300 flex items-center justify-center"
                            aria-label="Remove selected image"
                        >
                            <X className="size-4" />
                        </button>
                    </div>
                </div>
            )}

            {/* Message input */}
            <form
                onSubmit={handleSendMessage}
                className="p-4 border-t border-base-300 flex items-center gap-2"
            >
                <input
                    type="file"
                    accept="image/jpeg,image/png,image/gif,image/webp"
                    ref={fileInputRef}
                    onChange={handleImageChange}
                    className="hidden"
                />

                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="btn btn-ghost btn-circle"
                    title="Attach image"
                    aria-label="Attach image"
                >
                    <Image className="size-5" />
                </button>

                <input
                    type="text"
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    placeholder="Type a message..."
                    className="input input-bordered flex-1 rounded-full"
                    maxLength={10000}
                />

                <button
                    type="submit"
                    disabled={
                        isSendingMessage ||
                        (!text.trim() && !imagePreview)
                    }
                    className="btn btn-primary btn-circle"
                    aria-label="Send message"
                >
                    {isSendingMessage ? (
                        <Loader2 className="size-5 animate-spin" />
                    ) : (
                        <Send className="size-5" />
                    )}
                </button>
            </form>
        </div>
    );
};

export default ChatContainer;