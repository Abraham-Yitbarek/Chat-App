
import { create } from "zustand";
import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:5001";

export const useSocketStore = create((set, get) => ({
    socket: null,
    onlineUsers: [],

    connectSocket: () => {
        const { socket } = get();

        // Reuse an existing socket connection.
        if (socket) {
            if (!socket.connected && !socket.active) {
                socket.connect();
            }

            return;
        }

        const newSocket = io(SOCKET_URL, {
            withCredentials: true,
            autoConnect: false,
            reconnection: true,
            reconnectionAttempts: Infinity,
            reconnectionDelay: 1000,
            reconnectionDelayMax: 5000,
        });

        newSocket.on("connect", () => {
            console.log("Socket connected:", newSocket.id);
        });

        newSocket.on("connect_error", (error) => {
            console.error(
                "Socket connection error:",
                error.message
            );
        });

        newSocket.on("getOnlineUsers", (userIds) => {
            set({ onlineUsers: userIds });
        });

        newSocket.on("disconnect", (reason) => {
            console.log("Socket disconnected:", reason);

            set({ onlineUsers: [] });
        });

        set({ socket: newSocket });

        newSocket.connect();
    },

    disconnectSocket: () => {
        const { socket } = get();

        if (socket) {
            socket.removeAllListeners();
            socket.disconnect();
        }

        set({
            socket: null,
            onlineUsers: [],
        });
    },
}));