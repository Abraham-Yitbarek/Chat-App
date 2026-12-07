
import { useState } from "react";
import { useChatStore } from "../store/useChatStore.js";
import { useSocketStore } from "../store/useSocketStore.js";
import { useAuthStore } from "../store/useAuthStore.js";
import SidebarSkeleton from "./skeletons/SidebarSkeleton.jsx";
import { MessageCircle, UserPlus, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";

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
        if (openingUserId) return;

        const existingConversation = conversations.find(
            (conversation) =>
                conversation.type === "direct" &&
                conversation.participants?.some(
                    (participant) => participant._id === user._id
                )
        );

        if (existingConversation) {
            setSelectedConversation(existingConversation);
            return;
        }

        setOpeningUserId(user._id);

        try {
            await createDirectConversation(user._id);
        } finally {
            setOpeningUserId(null);
        }
    };

    const filteredConversations = showOnlineOnly
        ? conversations.filter((conversation) => {
            if (conversation.type === "group") {
                return conversation.participants?.some(
                    (participant) =>
                        participant._id !== authUser?._id &&
                        onlineUsers.includes(participant._id)
                );
            }

            return getConversationInfo(conversation).isOnline;
        })
        : conversations;

    const filteredUsers = showOnlineOnly
        ? users.filter((user) => onlineUsers.includes(user._id))
        : users;

    const isLoading = isUserLoading || isConversationLoading;

    if (isLoading) return <SidebarSkeleton />;

    return (
        <aside className="h-full w-20 lg:w-72 border-r border-base-300 flex flex-col transition-all duration-200">
            {/* Sidebar header */}
            <div className="border-b border-base-300 w-full p-5">
                <div className="flex items-center gap-2">
                    <MessageCircle className="size-6" />

                    <span className="font-medium hidden lg:block">
                        Conversations
                    </span>
                </div>

                <div className="mt-3 hidden lg:flex items-center gap-2">
                    <label className="cursor-pointer flex items-center gap-2">
                        <input
                            type="checkbox"
                            checked={showOnlineOnly}
                            onChange={(event) =>
                                setShowOnlineOnly(event.target.checked)
                            }
                            className="checkbox checkbox-sm"
                        />

                        <span className="text-sm">
                            Show online only
                        </span>
                    </label>

                    <span className="text-xs text-zinc-400">
                        ({onlineUsers.length} online)
                    </span>
                </div>
            </div>

            {/* Conversations and contacts */}
            <div className="overflow-y-auto w-full p-3 flex-1">
                <div className="hidden lg:block text-xs uppercase text-zinc-400 font-medium mb-2 px-2">
                    Your conversations
                </div>

                {filteredConversations.map((conversation) => {
                    const info = getConversationInfo(conversation);

                    return (
                        <button
                            key={conversation._id}
                            type="button"
                            aria-label={`Open conversation with ${info.name}`}
                            aria-pressed={
                                selectedConversation?._id === conversation._id
                            }
                            onClick={() =>
                                setSelectedConversation(conversation)
                            }
                            className={`
                                w-full p-3 flex items-center gap-3
                                hover:bg-base-300 transition-colors rounded-lg
                                ${
                                    selectedConversation?._id === conversation._id
                                        ? "bg-base-300 ring-1 ring-base-300"
                                        : ""
                                }
                            `}
                        >
                            <div className="relative mx-auto lg:mx-0 shrink-0">
                                <img
                                    src={info.image}
                                    alt={info.name}
                                    className="size-12 object-cover rounded-full"
                                />

                                {info.isOnline && (
                                    <span className="absolute bottom-0 right-0 size-3 bg-green-500 rounded-full ring-2 ring-base-100" />
                                )}
                            </div>

                            <div className="hidden lg:block text-left min-w-0 flex-1">
                                <div className="font-medium truncate">
                                    {info.name}
                                </div>

                                <div className="text-sm text-zinc-400">
                                    {conversation.type === "group"
                                        ? `${conversation.participants?.length || 0} members`
                                        : info.isOnline
                                            ? "Online"
                                            : "Offline"}
                                </div>
                            </div>
                        </button>
                    );
                })}

                {filteredConversations.length === 0 && (
                    <div className="text-center text-zinc-400 text-sm py-4">
                        {showOnlineOnly
                            ? "No online conversations"
                            : "No conversations yet"}
                    </div>
                )}

                {/* Contacts */}
                <div className="hidden lg:flex items-center gap-2 text-xs uppercase text-zinc-400 font-medium mt-6 mb-2 px-2">
                    <UserPlus className="size-4" />
                    Start a conversation
                </div>

                {filteredUsers.map((user) => (
                    <button
                        key={user._id}
                        type="button"
                        disabled={openingUserId !== null}
                        aria-label={`Start conversation with ${user.fullName}`}
                        onClick={() => handleUserClick(user)}
                        className="w-full p-3 flex items-center gap-3 hover:bg-base-300 transition-colors rounded-lg disabled:opacity-60"
                    >
                        <div className="relative mx-auto lg:mx-0 shrink-0">
                            <img
                                src={user.profilePic || "/avatar.png"}
                                alt={user.fullName}
                                className="size-12 object-cover rounded-full"
                            />

                            {onlineUsers.includes(user._id) && (
                                <span className="absolute bottom-0 right-0 size-3 bg-green-500 rounded-full ring-2 ring-base-100" />
                            )}
                        </div>

                        <div className="hidden lg:block text-left min-w-0 flex-1">
                            <div className="font-medium truncate">
                                {user.fullName}
                            </div>

                            <div className="text-sm text-zinc-400">
                                {openingUserId === user._id ? (
                                    <span className="flex items-center gap-1">
                                        <Loader2 className="size-3 animate-spin" />
                                        Opening...
                                    </span>
                                ) : onlineUsers.includes(user._id) ? (
                                    "Online"
                                ) : (
                                    "Offline"
                                )}
                            </div>
                        </div>
                    </button>
                ))}

                {filteredUsers.length === 0 && (
                    <div className="hidden lg:block text-center text-zinc-400 text-sm py-3">
                        {showOnlineOnly
                            ? "No online contacts"
                            : "No contacts found"}
                    </div>
                )}
            </div>

            {/* Current user profile */}
            {authUser && (
                <div className="border-t border-base-300 p-3 mt-auto">
                    <Link
                        to="/profile"
                        className="flex items-center gap-3 hover:bg-base-300 rounded-lg p-2 transition-colors"
                    >
                        <div className="relative mx-auto lg:mx-0">
                            <img
                                src={authUser.profilePic || "/avatar.png"}
                                alt={authUser.fullName}
                                className="size-8 rounded-full object-cover"
                            />

                            <span className="absolute bottom-0 right-0 size-2.5 bg-green-500 rounded-full ring-2 ring-base-100" />
                        </div>

                        <div className="hidden lg:block text-left min-w-0">
                            <div className="font-medium truncate text-sm">
                                {authUser.fullName}
                            </div>

                            <div className="text-xs text-green-500">
                                Online
                            </div>
                        </div>
                    </Link>
                </div>
            )}
        </aside>
    );
};

export default Sidebar;