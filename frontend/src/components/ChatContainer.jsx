
import { useEffect, useRef, useState } from "react";
import {
    Send,
    Image,
    X,
    Loader2,
    Phone,
    Video,
    MoreVertical,
    Smile,
    Paperclip,
    CheckCheck,
    MessageCircle,
} from "lucide-react";
import toast from "react-hot-toast";

import { useChatStore } from "../store/useChatStore.js";
import { useSocketStore } from "../store/useSocketStore.js";
import { useAuthStore } from "../store/useAuthStore.js";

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

    useEffect(() => {
        messageEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages]);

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

    const removeImage = () => {
        readerRef.current?.abort();
        readerRef.current = null;

        setImagePreview(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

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
        <div className="flex h-full min-w-0 flex-1 flex-col overflow-hidden bg-base-100">

            {/* Chat header */}
            <header className="flex items-center justify-between border-b border-base-300/60 bg-base-100 px-4 py-4 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                    <div className="relative shrink-0">
                        <img
                            src={conversationImage}
                            alt={conversationName}
                            className="size-11 rounded-full border border-base-300 object-cover"
                        />

                        {isOnline && (
                            <span className="absolute bottom-0 right-0 size-3.5 rounded-full border-[3px] border-base-100 bg-green-500" />
                        )}
                    </div>

                    <div className="min-w-0">
                        <h2 className="truncate text-sm font-bold sm:text-base">
                            {conversationName}
                        </h2>

                        <div className="mt-1 flex items-center gap-1.5">
                            <span
                                className={`size-1.5 rounded-full ${
                                    isGroup
                                        ? "bg-primary"
                                        : isOnline
                                            ? "bg-green-500"
                                            : "bg-base-content/30"
                                }`}
                            />

                            <p className="truncate text-xs text-base-content/50">
                                {isGroup
                                    ? `${selectedConversation.participants?.length || 0} members`
                                    : isOnline
                                        ? "Active now"
                                        : "Offline"}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                    <button
                        type="button"
                        disabled
                        title="Voice calls coming soon"
                        aria-label="Voice call coming soon"
                        className="hidden size-9 cursor-not-allowed items-center justify-center rounded-xl text-base-content/35 sm:flex"
                    >
                        <Phone size={18} />
                    </button>

                    <button
                        type="button"
                        disabled
                        title="Video calls coming soon"
                        aria-label="Video call coming soon"
                        className="hidden size-9 cursor-not-allowed items-center justify-center rounded-xl text-base-content/35 sm:flex"
                    >
                        <Video size={19} />
                    </button>

                    <button
                        type="button"
                        disabled
                        title="More options coming soon"
                        aria-label="More options coming soon"
                        className="flex size-9 cursor-not-allowed items-center justify-center rounded-xl text-base-content/35"
                    >
                        <MoreVertical size={19} />
                    </button>
                </div>
            </header>

            {/* Message area */}
            <div className="flex-1 space-y-5 overflow-y-auto bg-base-200/30 px-4 py-6 sm:px-6">

                {isMessageLoading ? (
                    <div className="flex h-full items-center justify-center">
                        <div className="flex flex-col items-center gap-3">
                            <Loader2 className="size-8 animate-spin text-primary" />
                            <p className="text-sm text-base-content/45">
                                Loading messages...
                            </p>
                        </div>
                    </div>
                ) : messages.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center text-center">
                        <div className="mb-5 flex size-20 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                            <MessageCircle size={34} strokeWidth={1.5} />
                        </div>

                        <h3 className="text-lg font-bold">
                            Say hello!
                        </h3>

                        <p className="mt-2 max-w-xs text-sm leading-relaxed text-base-content/45">
                            This is the beginning of your conversation.
                            Send a message and make someone's day.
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
                                className={`flex w-full ${
                                    isOwnMessage
                                        ? "justify-end"
                                        : "justify-start"
                                }`}
                            >
                                <div className={`flex max-w-[85%] items-end gap-2 sm:max-w-[70%] ${
                                    isOwnMessage ? "flex-row-reverse" : "flex-row"
                                }`}>
                                    {!isOwnMessage && (
                                        <img
                                            src={
                                                message.senderId?.profilePic ||
                                                conversationImage
                                            }
                                            alt="Sender"
                                            className="mb-1 size-7 shrink-0 rounded-full object-cover"
                                        />
                                    )}

                                    <div className="min-w-0">
                                        {!isOwnMessage && isGroup && (
                                            <p className="mb-1 ml-1 text-xs font-semibold text-base-content/50">
                                                {message.senderId?.fullName || "Member"}
                                            </p>
                                        )}

                                        <div
                                            className={`overflow-hidden rounded-2xl px-4 py-3 shadow-sm ${
                                                isOwnMessage
                                                    ? "rounded-br-md bg-primary text-primary-content"
                                                    : "rounded-bl-md border border-base-300/50 bg-base-100 text-base-content"
                                            }`}
                                        >
                                            {message.image && (
                                                <img
                                                    src={message.image}
                                                    alt="Message attachment"
                                                    className="mb-2 max-h-72 max-w-full rounded-xl object-contain"
                                                />
                                            )}

                                            {message.text && (
                                                <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
                                                    {message.text}
                                                </p>
                                            )}
                                        </div>

                                        <div className={`mt-1.5 flex items-center gap-1 px-1 ${
                                            isOwnMessage
                                                ? "justify-end"
                                                : "justify-start"
                                        }`}>
                                            <span className="text-[10px] text-base-content/40">
                                                {message.createdAt
                                                    ? new Date(
                                                        message.createdAt
                                                    ).toLocaleTimeString([], {
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                    })
                                                    : ""}
                                            </span>

                                            {isOwnMessage && (
                                                <CheckCheck
                                                    size={12}
                                                    className="text-primary"
                                                />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}

                <div ref={messageEndRef} />
            </div>

            {/* Selected image preview */}
            {imagePreview && (
                <div className="border-t border-base-300/50 bg-base-100 px-5 pt-3">
                    <div className="relative inline-block">
                        <img
                            src={imagePreview}
                            alt="Selected attachment"
                            className="size-20 rounded-xl border border-base-300 object-cover"
                        />

                        <button
                            type="button"
                            onClick={removeImage}
                            aria-label="Remove selected image"
                            className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-base-content text-base-100 shadow-md transition-transform hover:scale-110"
                        >
                            <X size={14} />
                        </button>
                    </div>
                </div>
            )}

            {/* Message composer */}
            <div className="border-t border-base-300/60 bg-base-100 px-3 py-4 sm:px-5">
                <form
                    onSubmit={handleSendMessage}
                    className="flex items-end gap-2 rounded-2xl border border-base-300/70 bg-base-200/50 p-2 transition-all focus-within:border-primary/40 focus-within:bg-base-100 focus-within:shadow-sm"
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
                        title="Attach image"
                        aria-label="Attach image"
                        className="flex size-10 shrink-0 items-center justify-center rounded-xl text-base-content/45 transition-colors hover:bg-base-300/70 hover:text-primary"
                    >
                        <Paperclip size={19} />
                    </button>

                    <input
                        type="text"
                        value={text}
                        onChange={(event) => setText(event.target.value)}
                        placeholder="Write your message..."
                        className="min-w-0 flex-1 bg-transparent px-2 py-2.5 text-sm outline-none placeholder:text-base-content/40"
                        maxLength={10000}
                    />

                    <button
                        type="button"
                        disabled
                        title="Emoji picker coming soon"
                        aria-label="Emoji picker coming soon"
                        className="hidden size-10 shrink-0 cursor-not-allowed items-center justify-center rounded-xl text-base-content/30 sm:flex"
                    >
                        <Smile size={19} />
                    </button>

                    <button
                        type="submit"
                        disabled={
                            isSendingMessage ||
                            (!text.trim() && !imagePreview)
                        }
                        aria-label="Send message"
                        className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-content shadow-sm transition-all hover:brightness-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        {isSendingMessage ? (
                            <Loader2 size={19} className="animate-spin" />
                        ) : (
                            <Send size={18} />
                        )}
                    </button>
                </form>

                <p className="mt-2 text-center text-[10px] text-base-content/35">
                    Your conversations are better together.
                </p>
            </div>
        </div>
    );
};

export default ChatContainer;