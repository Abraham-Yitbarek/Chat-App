
import { create } from "zustand";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axios.js";
import { useSocketStore } from "./useSocketStore.js";

const sortConversations = (conversations) => {
    return [...conversations].sort((a, b) => {
        const dateA = new Date(a.lastMessageAt || a.updatedAt || 0);
        const dateB = new Date(b.lastMessageAt || b.updatedAt || 0);

        return dateB - dateA;
    });
};

export const useChatStore = create((set, get) => ({
    conversations: [],
    messages: [],
    users: [],
    selectedConversation: null,

    isUserLoading: false,
    isConversationLoading: false,
    isMessageLoading: false,
    isSendingMessage: false,

    // Tracks the latest message-loading request.
    messageRequestId: 0,

    getUsers: async () => {
        set({ isUserLoading: true });

        try {
            const res = await axiosInstance.get("/messages/user");

            set({ users: res.data });
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to load users"
            );
        } finally {
            set({ isUserLoading: false });
        }
    },

    getConversations: async () => {
        set({ isConversationLoading: true });

        try {
            const res = await axiosInstance.get("/conversations");

            set({
                conversations: sortConversations(res.data),
            });
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to load conversations"
            );
        } finally {
            set({ isConversationLoading: false });
        }
    },

    createDirectConversation: async (userId) => {
        try {
            const res = await axiosInstance.post("/conversations/direct", {
                userId,
            });

            const conversation = res.data;

            set((state) => ({
                conversations: sortConversations([
                    conversation,
                    ...state.conversations.filter(
                        (item) => item._id !== conversation._id
                    ),
                ]),
                selectedConversation: conversation,
                messages: [],
                isMessageLoading: false,
                messageRequestId: state.messageRequestId + 1,
            }));

            return conversation;
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to open conversation"
            );

            return null;
        }
    },

    createGroupConversation: async (data) => {
        try {
            const res = await axiosInstance.post(
                "/conversations/group",
                data
            );

            const conversation = res.data;

            set((state) => ({
                conversations: sortConversations([
                    conversation,
                    ...state.conversations.filter(
                        (item) => item._id !== conversation._id
                    ),
                ]),
                selectedConversation: conversation,
                messages: [],
                isMessageLoading: false,
                messageRequestId: state.messageRequestId + 1,
            }));

            return conversation;
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to create group conversation"
            );

            return null;
        }
    },

    getMessages: async (conversationId) => {
        const requestId = get().messageRequestId + 1;

        set({
            messageRequestId: requestId,
            isMessageLoading: true,
            messages: [],
        });

        try {
            const res = await axiosInstance.get(
                `/messages/${conversationId}`
            );

            const currentState = get();

            if (
                currentState.selectedConversation?._id === conversationId &&
                currentState.messageRequestId === requestId
            ) {
                set({ messages: res.data });
            }
        } catch (error) {
            const currentState = get();

            if (
                currentState.selectedConversation?._id === conversationId &&
                currentState.messageRequestId === requestId
            ) {
                toast.error(
                    error.response?.data?.message ||
                    "Failed to load messages"
                );
            }
        } finally {
            const currentState = get();

            if (
                currentState.selectedConversation?._id === conversationId &&
                currentState.messageRequestId === requestId
            ) {
                set({ isMessageLoading: false });
            }
        }
    },

    setSelectedConversation: (conversation) => {
        set((state) => ({
            selectedConversation: conversation,
            messages: [],
            isMessageLoading: false,
            messageRequestId: state.messageRequestId + 1,
        }));
    },

    sendMessage: async (messageData) => {
        const conversation = get().selectedConversation;

        if (!conversation) {
            toast.error("Please select a conversation first");
            return null;
        }

        set({ isSendingMessage: true });

        try {
            const res = await axiosInstance.post(
                `/messages/send/${conversation._id}`,
                messageData
            );

            const newMessage = res.data;

            set((state) => {
                const alreadyExists = state.messages.some(
                    (message) => message._id === newMessage._id
                );

                const updatedConversations = state.conversations.map(
                    (item) =>
                        item._id === conversation._id
                            ? {
                                ...item,
                                lastMessage: newMessage,
                                lastMessageAt: newMessage.createdAt,
                            }
                            : item
                );

                return {
                    messages:
                        state.selectedConversation?._id === conversation._id &&
                        !alreadyExists
                            ? [...state.messages, newMessage]
                            : state.messages,

                    conversations: sortConversations(updatedConversations),
                };
            });

            return newMessage;
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to send message"
            );

            return null;
        } finally {
            set({ isSendingMessage: false });
        }
    },

    subscribeToMessages: () => {
        const socket = useSocketStore.getState().socket;

        if (!socket) return;

        socket.off("newMessage");

        socket.on("newMessage", (newMessage) => {
            const conversationId =
                newMessage.conversationId?.toString();

            if (!conversationId) return;

            const conversationExists = get().conversations.some(
                (conversation) => conversation._id === conversationId
            );

            if (!conversationExists) {
                get().getConversations();
                return;
            }

            set((state) => {
                const alreadyExists = state.messages.some(
                    (message) => message._id === newMessage._id
                );

                const updatedConversations = state.conversations.map(
                    (conversation) =>
                        conversation._id === conversationId
                            ? {
                                ...conversation,
                                lastMessage: newMessage,
                                lastMessageAt: newMessage.createdAt,
                            }
                            : conversation
                );

                return {
                    conversations: sortConversations(updatedConversations),

                    messages:
                        state.selectedConversation?._id === conversationId &&
                        !alreadyExists
                            ? [...state.messages, newMessage]
                            : state.messages,
                };
            });
        });
    },

    unsubscribeFromMessages: () => {
        const socket = useSocketStore.getState().socket;

        if (socket) {
            socket.off("newMessage");
        }
    },

    clearSelectedConversation: () => {
        set((state) => ({
            selectedConversation: null,
            messages: [],
            isMessageLoading: false,
            messageRequestId: state.messageRequestId + 1,
        }));
    },
}));