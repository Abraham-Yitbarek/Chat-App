
import { Server } from "socket.io";
import http from "http";
import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        credentials: true,
    },
});

// Stores multiple socket connections per user.
const userSocketMap = new Map();

export function getReceiverSocketId(userId) {
    return userSocketMap.get(userId.toString());
}

export function getUserSocketIds(userId) {
    return Array.from(
        userSocketMap.get(userId.toString()) || []
    );
}

// Authenticate Socket.IO connections using the existing JWT cookie.
io.use(async (socket, next) => {
    try {
        const cookieHeader = socket.handshake.headers.cookie || "";

        const tokenCookie = cookieHeader
            .split(";")
            .map((cookie) => cookie.trim())
            .find((cookie) => cookie.startsWith("jwt="));

        if (!tokenCookie) {
            return next(new Error("Unauthorized: No authentication token."));
        }

        const token = decodeURIComponent(
            tokenCookie.substring("jwt=".length)
        );

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not configured.");
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (!decoded.userId) {
            return next(new Error("Unauthorized: Invalid token payload."));
        }

        const user = await User.findById(decoded.userId).select("_id");

        if (!user) {
            return next(new Error("Unauthorized: User not found."));
        }

        socket.userId = user._id.toString();

        next();
    } catch (error) {
        console.error("Socket authentication error:", error.message);

        next(new Error("Unauthorized"));
    }
});

io.on("connection", (socket) => {
    const userId = socket.userId;

    console.log("Authenticated user connected:", userId);

    // Join a private room for this user.
    socket.join(userId);

    // Track all connected devices.
    if (!userSocketMap.has(userId)) {
        userSocketMap.set(userId, new Set());
    }

    userSocketMap.get(userId).add(socket.id);

    // Broadcast online users.
    io.emit("getOnlineUsers", Array.from(userSocketMap.keys()));

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);

        const userSockets = userSocketMap.get(userId);

        if (userSockets) {
            userSockets.delete(socket.id);

            // Only mark the user offline after their final device disconnects.
            if (userSockets.size === 0) {
                userSocketMap.delete(userId);
            }
        }

        io.emit("getOnlineUsers", Array.from(userSocketMap.keys()));
    });
});

export { io, app, server };