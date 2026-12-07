
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
    MessageCircle,
    UserPlus,
    Loader2,
    Search,
    Users,
    Circle,
} from "lucide-react";

import { useChatStore } from "../store/useChatStore.js";
import { useSocketStore } from "../store/useSocketStore.js";
import { useAuthStore } from "../store/useAuthStore.js";
import SidebarSkeleton from "./skeletons/SidebarSkeleton.jsx";

const Sidebar = () => {
    const {
        conversations,
        users,
        selectedConversation,
        setSelectedConversation,
        createDirectConversation,
        isUserLoading,
        isConversationLoading,
    } = useChatStore();

    const { onlineUsers } = useSocketStore();
    const { authUser } = useAuthStore();

    const [showOnlineOnly, setShowOnlineOnly] = useState(false);
    const [openingUserId, setOpeningUserId] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeTab, setActiveTab] = useState("chats");

    // Prevent multiple requests from rapid repeated clicks.
    const openingUserRef = useRef(false);

    const getConversationInfo = (conversation) => {
        if (conversation.type === "group") {
            return {
                name: conversation.name,
                image: conversation.groupImage || "/avatar.png",
                isOnline: false,
            };
        }

        const otherParticipant = conversation.participants?.find(
            (participant) => participant._id !== authUser?._id
        );

        return {
            name: otherParticipant?.fullName || "Unknown user",
            image: otherParticipant?.profilePic || "/avatar.png",
            isOnline: onlineUsers.includes(otherParticipant?._id),
        };
    };

    const handleUserClick = async (user) => {
        if (!user?._id || openingUserRef.current) return;

        // Find an existing direct conversation with this user.
        const existingConversation = conversations.find(
            (conversation) =>
                conversation.type === "direct" &&
                conversation.participants?.some(
                    (participant) =>
                        String(participant._id) === String(user._id)
                )
        );

        // Reuse an existing conversation instead of creating another.
        if (existingConversation) {
            setSelectedConversation(existingConversation);
            setActiveTab("chats");
            return;
        }

        openingUserRef.current = true;
        setOpeningUserId(user._id);

        try {
            await createDirectConversation(user._id);
            setActiveTab("chats");
        } catch (error) {
            console.error("Failed to open conversation:", error);
        } finally {
            openingUserRef.current = false;
            setOpeningUserId(null);
        }
    };

    const handleConversationClick = (conversation) => {
        if (!conversation?._id) return;

        // Ignore repeated clicks on the already selected conversation.
        if (
            String(selectedConversation?._id) ===
            String(conversation._id)
        ) {
            return;
        }

        setSelectedConversation(conversation);
    };

    const filteredConversations = conversations.filter((conversation) => {
        const info = getConversationInfo(conversation);

        const matchesSearch = info.name
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase());

        const matchesOnline =
            !showOnlineOnly ||
            (conversation.type === "group"
                ? conversation.participants?.some(
                    (participant) =>
                        participant._id !== authUser?._id &&
                        onlineUsers.includes(participant._id)
                )
                : info.isOnline);

        return matchesSearch && matchesOnline;
    });

    const filteredUsers = users.filter((user) => {
        const matchesSearch = user.fullName
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase());

        const matchesOnline =
            !showOnlineOnly || onlineUsers.includes(user._id);

        return matchesSearch && matchesOnline;
    });

    const isLoading = isUserLoading || isConversationLoading;

    if (isLoading) return <SidebarSkeleton />;

    return (
        <aside className="flex h-full w-full shrink-0 flex-col border-r border-base-300/70 bg-base-100 sm:w-80 lg:w-[340px]">

            {/* Header */}
            <div className="px-5 pb-4 pt-6">
                <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                            <MessageCircle size={21} />
                        </div>

                        <div>
                            <h2 className="text-xl font-bold tracking-tight">
                                Chatty
                            </h2>
                            <p className="text-xs text-base-content/50">
                                Your conversations
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-1.5 rounded-full bg-base-200 px-3 py-1.5">
                        <span className="size-2 rounded-full bg-green-500" />
                        <span className="text-xs font-medium text-base-content/60">
                            {onlineUsers.length} online
                        </span>
                    </div>
                </div>

                {/* Search */}
                <div className="flex items-center gap-2 rounded-xl border border-base-300/70 bg-base-200/70 px-3 transition-all focus-within:border-primary/50 focus-within:bg-base-100 focus-within:shadow-sm">
                    <Search
                        size={17}
                        className="shrink-0 text-base-content/40"
                    />

                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(event) =>
                            setSearchQuery(event.target.value)
                        }
                        placeholder="Search conversations..."
                        aria-label="Search conversations and contacts"
                        className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-base-content/40"
                    />

                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => setSearchQuery("")}
                            className="text-xs text-base-content/50 hover:text-base-content"
                            aria-label="Clear search"
                        >
                            Clear
                        </button>
                    )}
                </div>

                {/* Tabs */}
                <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-base-200 p-1">
                    <button
                        type="button"
                        onClick={() => setActiveTab("chats")}
                        className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-all ${
                            activeTab === "chats"
                                ? "bg-base-100 text-primary shadow-sm"
                                : "text-base-content/50 hover:text-base-content"
                        }`}
                    >
                        <MessageCircle size={16} />
                        Chats
                        <span className="text-xs opacity-60">
                            {conversations.length}
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab("contacts")}
                        className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-all ${
                            activeTab === "contacts"
                                ? "bg-base-100 text-primary shadow-sm"
                                : "text-base-content/50 hover:text-base-content"
                        }`}
                    >
                        <Users size={16} />
                        Contacts
                    </button>
                </div>

                {/* Online filter */}
                <label className="mt-4 flex cursor-pointer items-center justify-between">
                    <span className="flex items-center gap-2 text-xs font-medium text-base-content/55">
                        <Circle
                            size={9}
                            className="fill-green-500 text-green-500"
                        />
                        Show online only
                    </span>

                    <input
                        type="checkbox"
                        checked={showOnlineOnly}
                        onChange={(event) =>
                            setShowOnlineOnly(event.target.checked)
                        }
                        className="toggle toggle-sm toggle-success"
                    />
                </label>
            </div>

            {/* List */}
            <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3">

                {activeTab === "chats" && (
                    <>
                        <div className="mb-2 flex items-center justify-between px-2 py-2">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-base-content/40">
                                Recent conversations
                            </h3>
                        </div>

                        {filteredConversations.map((conversation) => {
                            const info = getConversationInfo(conversation);

                            const isSelected =
                                String(selectedConversation?._id) ===
                                String(conversation._id);

                            return (
                                <button
                                    key={conversation._id}
                                    type="button"
                                    aria-label={`Open conversation with ${info.name}`}
                                    aria-pressed={isSelected}
                                    onClick={() =>
                                        handleConversationClick(conversation)
                                    }
                                    className={`group mb-1 flex w-full items-center gap-3 rounded-xl p-3 text-left transition-all duration-200 ${
                                        isSelected
                                            ? "bg-primary/10 ring-1 ring-primary/15"
                                            : "hover:bg-base-200"
                                    }`}
                                >
                                    <div className="relative shrink-0">
                                        <img
                                            src={info.image}
                                            alt={info.name}
                                            className="size-12 rounded-full border border-base-300/50 object-cover"
                                        />

                                        {info.isOnline && (
                                            <span className="absolute bottom-0 right-0 size-3.5 rounded-full border-[3px] border-base-100 bg-green-500" />
                                        )}

                                        {conversation.type === "group" && (
                                            <span className="absolute -bottom-1 -right-1 flex size-5 items-center justify-center rounded-full border-2 border-base-100 bg-primary text-primary-content">
                                                <Users size={10} />
                                            </span>
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p
                                            className={`truncate text-sm font-semibold ${
                                                isSelected
                                                    ? "text-primary"
                                                    : "text-base-content"
                                            }`}
                                        >
                                            {info.name}
                                        </p>

                                        <p className="mt-1 truncate text-xs text-base-content/45">
                                            {conversation.type === "group"
                                                ? `${conversation.participants?.length || 0} members`
                                                : info.isOnline
                                                    ? "Online now"
                                                    : "Offline"}
                                        </p>
                                    </div>

                                    <span
                                        className={`size-1.5 shrink-0 rounded-full transition-colors ${
                                            isSelected
                                                ? "bg-primary"
                                                : "bg-transparent group-hover:bg-base-content/20"
                                        }`}
                                    />
                                </button>
                            );
                        })}

                        {filteredConversations.length === 0 && (
                            <div className="px-4 py-12 text-center">
                                <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-2xl bg-base-200 text-base-content/35">
                                    <MessageCircle size={24} />
                                </div>

                                <p className="text-sm font-semibold">
                                    No conversations found
                                </p>

                                <p className="mt-1 text-xs text-base-content/45">
                                    Try another search or start a new chat.
                                </p>
                            </div>
                        )}
                    </>
                )}

                {activeTab === "contacts" && (
                    <>
                        <div className="mb-2 flex items-center justify-between px-2 py-2">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-base-content/40">
                                People
                            </h3>

                            <span className="text-xs text-base-content/40">
                                {filteredUsers.length} contacts
                            </span>
                        </div>

                        {filteredUsers.map((user) => (
                            <button
                                key={user._id}
                                type="button"
                                disabled={openingUserId !== null}
                                aria-label={`Start conversation with ${user.fullName}`}
                                onClick={() => handleUserClick(user)}
                                className="mb-1 flex w-full items-center gap-3 rounded-xl p-3 text-left transition-all hover:bg-base-200 disabled:cursor-wait disabled:opacity-60"
                            >
                                <div className="relative shrink-0">
                                    <img
                                        src={user.profilePic || "/avatar.png"}
                                        alt={user.fullName}
                                        className="size-12 rounded-full border border-base-300/50 object-cover"
                                    />

                                    {onlineUsers.includes(user._id) && (
                                        <span className="absolute bottom-0 right-0 size-3.5 rounded-full border-[3px] border-base-100 bg-green-500" />
                                    )}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-semibold">
                                        {user.fullName}
                                    </p>

                                    <p className="mt-1 text-xs text-base-content/45">
                                        {openingUserId === user._id ? (
                                            <span className="flex items-center gap-1">
                                                <Loader2
                                                    size={12}
                                                    className="animate-spin"
                                                />
                                                Opening conversation...
                                            </span>
                                        ) : onlineUsers.includes(user._id) ? (
                                            "Online now"
                                        ) : (
                                            "Offline"
                                        )}
                                    </p>
                                </div>

                                <span className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                                    <UserPlus size={15} />
                                </span>
                            </button>
                        ))}

                        {filteredUsers.length === 0 && (
                            <div className="px-4 py-12 text-center">
                                <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-2xl bg-base-200 text-base-content/35">
                                    <Users size={24} />
                                </div>

                                <p className="text-sm font-semibold">
                                    No contacts found
                                </p>

                                <p className="mt-1 text-xs text-base-content/45">
                                    Try changing your search or filter.
                                </p>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Profile footer */}
            {authUser && (
                <div className="border-t border-base-300/70 p-4">
                    <Link
                        to="/profile"
                        className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-base-200"
                    >
                        <div className="relative shrink-0">
                            <img
                                src={authUser.profilePic || "/avatar.png"}
                                alt={authUser.fullName}
                                className="size-10 rounded-full border border-base-300 object-cover"
                            />

                            <span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-base-100 bg-green-500" />
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold">
                                {authUser.fullName}
                            </p>

                            <p className="text-xs text-base-content/45">
                                My account
                            </p>
                        </div>

                        <span className="text-xs font-medium text-primary">
                            Profile
                        </span>
                    </Link>
                </div>
            )}
        </aside>
    );
};

export default Sidebar;