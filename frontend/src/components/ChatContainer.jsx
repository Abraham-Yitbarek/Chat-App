
import { useEffect, useRef, useState } from "react";
import {
    Send,
    X,
    Loader2,
    Phone,
    Video,
    MoreVertical,
    Smile,
    Paperclip,
    CheckCheck,
    MessageCircle,
    Sparkles,
    ImagePlus,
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
        <div className="relative flex h-full min-w-0 flex-1 flex-col overflow-hidden bg-base-100">

            {/* Decorative background */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -right-32 top-20 size-72 rounded-full bg-primary/[0.035] blur-3xl" />
                <div className="absolute -bottom-32 -left-32 size-72 rounded-full bg-secondary/[0.035] blur-3xl" />
            </div>

            {/* Chat header */}
            <header className="relative z-10 flex shrink-0 items-center justify-between gap-3 border-b border-base-300/50 bg-base-100/90 px-3 py-3 backdrop-blur-xl sm:px-5 sm:py-4">
                <div className="flex min-w-0 items-center gap-3">
                    <div className="relative shrink-0">
                        <div className="rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 p-[2px]">
                            <img
                                src={conversationImage}
                                alt={conversationName}
                                className="size-11 rounded-[14px] border-2 border-base-100 object-cover sm:size-12"
                            />
                        </div>

                        {isOnline && (
                            <span className="absolute -bottom-0.5 -right-0.5 size-3.5 rounded-full border-[3px] border-base-100 bg-green-500 shadow-sm" />
                        )}
                    </div>

                    <div className="min-w-0">
                        <div className="flex min-w-0 items-center gap-2">
                            <h2 className="truncate text-sm font-bold tracking-tight sm:text-base">
                                {conversationName}
                            </h2>

                            {isGroup && (
                                <span className="hidden rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary sm:inline-flex">
                                    GROUP
                                </span>
                            )}
                        </div>

                        <div className="mt-1 flex items-center gap-1.5">
                            <span
                                className={`size-1.5 rounded-full ${
                                    isGroup
                                        ? "bg-primary"
                                        : isOnline
                                            ? "animate-pulse bg-green-500"
                                            : "bg-base-content/30"
                                }`}
                            />

                            <p className="truncate text-[11px] font-medium text-base-content/50 sm:text-xs">
                                {isGroup
                                    ? `${selectedConversation.participants?.length || 0} members`
                                    : isOnline
                                        ? "Active now"
                                        : "Offline"}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex shrink-0 items-center gap-1 sm:gap-2">
                    <button
                        type="button"
                        disabled
                        title="Voice calls coming soon"
                        aria-label="Voice call coming soon"
                        className="hidden size-9 cursor-not-allowed items-center justify-center rounded-xl text-base-content/30 sm:flex"
                    >
                        <Phone size={17} />
                    </button>

                    <button
                        type="button"
                        disabled
                        title="Video calls coming soon"
                        aria-label="Video call coming soon"
                        className="hidden size-9 cursor-not-allowed items-center justify-center rounded-xl text-base-content/30 sm:flex"
                    >
                        <Video size={18} />
                    </button>

                    <button
                        type="button"
                        disabled
                        title="More options coming soon"
                        aria-label="More options coming soon"
                        className="flex size-9 cursor-not-allowed items-center justify-center rounded-xl text-base-content/30"
                    >
                        <MoreVertical size={19} />
                    </button>
                </div>
            </header>

            {/* Message area */}
            <div className="relative z-0 flex-1 space-y-5 overflow-y-auto bg-base-200/20 px-3 py-5 sm:px-6 sm:py-7">

                {isMessageLoading ? (
                    <div className="flex h-full items-center justify-center">
                        <div className="flex flex-col items-center gap-3">
                            <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10">
                                <Loader2 className="size-7 animate-spin text-primary" />
                            </div>
                            <p className="text-sm font-medium text-base-content/45">
                                Loading your messages...
                            </p>
                        </div>
                    </div>
                ) : messages.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center px-4 text-center">
                        <div className="relative mb-6">
                            <div className="absolute inset-0 scale-150 rounded-full bg-primary/10 blur-2xl" />

                            <div className="relative flex size-24 items-center justify-center rounded-[30px] border border-primary/10 bg-gradient-to-br from-primary/15 via-secondary/10 to-base-100 shadow-lg shadow-primary/5">
                                <MessageCircle
                                    size={39}
                                    strokeWidth={1.5}
                                    className="text-primary"
                                />
                            </div>

                            <div className="absolute -right-2 -top-2 flex size-8 items-center justify-center rounded-xl border border-base-300/50 bg-base-100 shadow-md">
                                <Sparkles size={15} className="text-primary" />
                            </div>
                        </div>

                        <span className="mb-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                            Your conversation
                        </span>

                        <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                            Say hello!
                        </h3>

                        <p className="mt-2 max-w-xs text-sm leading-relaxed text-base-content/45">
                            This is the beginning of your conversation.
                            Send a message and make someone's day.
                        </p>

                        <div className="mt-6 flex items-center gap-2 text-xs text-base-content/35">
                            <span className="size-1.5 rounded-full bg-primary/60" />
                            <span>A little message goes a long way</span>
                        </div>
                    </div>
                ) : (
                    messages.map((message) => {
                        const isOwnMessage =
                            message.senderId?._id === authUser?._id ||
                            message.senderId === authUser?._id;

                        return (
                            <div
                                key={message._id}
                                className={`flex w-full animate-[fadeIn_0.25s_ease-out] ${
                                    isOwnMessage
                                        ? "justify-end"
                                        : "justify-start"
                                }`}
                            >
                                <div
                                    className={`flex max-w-[90%] items-end gap-2 sm:max-w-[75%] ${
                                        isOwnMessage
                                            ? "flex-row-reverse"
                                            : "flex-row"
                                    }`}
                                >
                                    {!isOwnMessage && (
                                        <img
                                            src={
                                                message.senderId?.profilePic ||
                                                conversationImage
                                            }
                                            alt="Sender"
                                            className="mb-1 size-7 shrink-0 rounded-xl border border-base-300/50 object-cover sm:size-8"
                                        />
                                    )}

                                    <div className="min-w-0">
                                        {!isOwnMessage && isGroup && (
                                            <p className="mb-1.5 ml-1 text-[11px] font-semibold text-base-content/50">
                                                {message.senderId?.fullName || "Member"}
                                            </p>
                                        )}

                                        <div
                                            className={`overflow-hidden rounded-[20px] px-4 py-3 shadow-sm transition-shadow hover:shadow-md ${
                                                isOwnMessage
                                                    ? "rounded-br-md bg-gradient-to-br from-primary to-primary/85 text-primary-content shadow-primary/10"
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

                                        <div
                                            className={`mt-1.5 flex items-center gap-1.5 px-1 ${
                                                isOwnMessage
                                                    ? "justify-end"
                                                    : "justify-start"
                                            }`}
                                        >
                                            <span className="text-[10px] font-medium text-base-content/40">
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
                <div className="relative z-10 border-t border-base-300/50 bg-base-100 px-4 pt-3 sm:px-5">
                    <div className="flex items-center gap-3 rounded-2xl border border-base-300/60 bg-base-200/40 p-2.5">
                        <div className="relative">
                            <img
                                src={imagePreview}
                                alt="Selected attachment"
                                className="size-16 rounded-xl border border-base-300 object-cover"
                            />

                            <div className="absolute -bottom-1 -right-1 flex size-5 items-center justify-center rounded-full bg-primary text-primary-content">
                                <ImagePlus size={11} />
                            </div>
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold">
                                Image ready to send
                            </p>
                            <p className="mt-1 text-[10px] text-base-content/45">
                                Your attachment is ready
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={removeImage}
                            aria-label="Remove selected image"
                            className="flex size-8 items-center justify-center rounded-xl bg-base-300/60 text-base-content/60 transition-all hover:bg-error/10 hover:text-error active:scale-95"
                        >
                            <X size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* Message composer */}
            <div className="relative z-10 shrink-0 border-t border-base-300/50 bg-base-100/95 px-3 py-3 backdrop-blur-xl sm:px-5 sm:py-4">
                <form
                    onSubmit={handleSendMessage}
                    className="flex items-end gap-1.5 rounded-[20px] border border-base-300/70 bg-base-200/40 p-2 transition-all duration-200 focus-within:border-primary/40 focus-within:bg-base-100 focus-within:shadow-lg focus-within:shadow-primary/5 sm:gap-2"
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
                        className="flex size-10 shrink-0 items-center justify-center rounded-xl text-base-content/45 transition-all duration-200 hover:bg-primary/10 hover:text-primary active:scale-90"
                    >
                        <Paperclip size={19} />
                    </button>

                    <input
                        type="text"
                        value={text}
                        onChange={(event) => setText(event.target.value)}
                        placeholder="Write your message..."
                        className="min-w-0 flex-1 bg-transparent px-2 py-2.5 text-sm text-base-content outline-none placeholder:text-base-content/40"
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
                        className="group flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-content shadow-md shadow-primary/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25 active:translate-y-0 active:scale-90 disabled:cursor-not-allowed disabled:opacity-35 disabled:shadow-none"
                    >
                        {isSendingMessage ? (
                            <Loader2 size={18} className="animate-spin" />
                        ) : (
                            <Send
                                size={18}
                                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                        )}
                    </button>
                </form>

                <p className="mt-2.5 text-center text-[10px] font-medium tracking-wide text-base-content/30">
                    Made for meaningful conversations
                </p>
            </div>
        </div>
    );
};

export default ChatContainer;