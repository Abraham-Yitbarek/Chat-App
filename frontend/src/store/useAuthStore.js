
import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";
import { useSocketStore } from "./useSocketStore.js";
import { useChatStore } from "./useChatStore.js";

const resetChatState = () => {
    useChatStore.setState({
        conversations: [],
        messages: [],
        users: [],
        selectedConversation: null,
        isUserLoading: false,
        isConversationLoading: false,
        isMessageLoading: false,
        isSendingMessage: false,
    });
};

const connectUserSocket = () => {
    useSocketStore.getState().connectSocket();

    useChatStore.getState().subscribeToMessages();
};

const disconnectUserSocket = () => {
    useChatStore.getState().unsubscribeFromMessages();
    useSocketStore.getState().disconnectSocket();
    resetChatState();
};

export const useAuthStore = create((set) => ({
    authUser: null,
    isSigningUp: false,
    isLoggingIn: false,
    isUpdatingProfile: false,
    isCheckingAuth: true,

    checkAuth: async () => {
        try {
            const res = await axiosInstance.get("/auth/check");

            set({ authUser: res.data });

            connectUserSocket();
        } catch (error) {
            console.log("Error in checkAuth:", error);

            disconnectUserSocket();

            set({ authUser: null });
        } finally {
            set({ isCheckingAuth: false });
        }
    },

    signup: async (data) => {
        set({ isSigningUp: true });

        try {
            const res = await axiosInstance.post("/auth/signup", data);

            set({ authUser: res.data });

            resetChatState();
            connectUserSocket();

            toast.success("Account created successfully");

            return res.data;
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to create account"
            );

            return null;
        } finally {
            set({ isSigningUp: false });
        }
    },

    login: async (data) => {
        set({ isLoggingIn: true });

        try {
            const res = await axiosInstance.post("/auth/login", data);

            set({ authUser: res.data });

            resetChatState();
            connectUserSocket();

            toast.success("Logged in successfully");

            return res.data;
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to log in"
            );

            return null;
        } finally {
            set({ isLoggingIn: false });
        }
    },

    logout: async () => {
        try {
            await axiosInstance.post("/auth/logout");

            disconnectUserSocket();

            set({ authUser: null });

            toast.success("Logged out successfully");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to log out"
            );
        }
    },

    updateProfile: async (data) => {
        set({ isUpdatingProfile: true });

        try {
            const res = await axiosInstance.put(
                "/auth/update-profile",
                data
            );

            set({ authUser: res.data });

            toast.success("Profile updated successfully");

            return res.data;
        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong"
            );

            return null;
        } finally {
            set({ isUpdatingProfile: false });
        }
    },
}));