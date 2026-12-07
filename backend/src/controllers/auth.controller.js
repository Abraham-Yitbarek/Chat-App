
import { generateToken } from "../lib/utiles.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import cloudinary from "../lib/cloudinary.js";

export const signup = async (req, res) => {
    try {
        const { fullName, email, password } = req.body || {};

        // Validate input types.
        if (
            typeof fullName !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            return res.status(400).json({
                message: "All fields are required.",
            });
        }

        const trimmedName = fullName.trim();
        const normalizedEmail = email.trim().toLowerCase();

        if (!trimmedName || !normalizedEmail || !password) {
            return res.status(400).json({
                message: "All fields are required.",
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters.",
            });
        }

        if (password.length > 128) {
            return res.status(400).json({
                message: "Password cannot exceed 128 characters.",
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Please enter a valid email address.",
            });
        }

        const existingUser = await User.findOne({
            email: normalizedEmail,
        });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already exists.",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            fullName: trimmedName,
            email: normalizedEmail,
            password: hashedPassword,
        });

        await newUser.save();

        generateToken(newUser._id, res);

        const userResponse = await User.findById(newUser._id)
            .select("-password");

        res.status(201).json(userResponse);
    } catch (error) {
        // Handle simultaneous registration with the same email.
        if (error.code === 11000) {
            return res.status(400).json({
                message: "Email already exists.",
            });
        }

        console.error("Error in signup controller:", error.message);

        res.status(500).json({
            message: "Internal server error",
        });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: "Email and password are required.",
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await User.findOne({
            email: normalizedEmail,
        });

        if (!user) {
            return res.status(400).json({
                message: "Invalid credentials.",
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(400).json({
                message: "Invalid credentials.",
            });
        }

        generateToken(user._id, res);

        const userResponse = await User.findById(user._id)
            .select("-password");

        res.status(200).json(userResponse);
    } catch (error) {
        console.error("Error in login controller:", error.message);

        res.status(500).json({
            message: "Internal server error",
        });
    }
};

export const logout = (req, res) => {
    try {
        res.clearCookie("jwt", {
            httpOnly: true,
            sameSite: "strict",
            secure: process.env.NODE_ENV === "production",
            path: "/",
        });

        res.status(200).json({
            message: "Logged out successfully.",
        });
    } catch (error) {
        console.error("Error in logout controller:", error.message);

        res.status(500).json({
            message: "Internal server error",
        });
    }
};

export const updateProfile = async (req, res) => {
    try {
        const { profilePic } = req.body || {};
        const userId = req.user._id;

        if (typeof profilePic !== "string" || !profilePic) {
            return res.status(400).json({
                message: "A profile picture is required.",
            });
        }

        // Accept supported image data URLs only.
        if (
            !/^data:image\/(jpeg|jpg|png|gif|webp);base64,/i.test(profilePic)
        ) {
            return res.status(400).json({
                message: "Invalid profile image format.",
            });
        }

        // Limit the encoded image size.
        if (profilePic.length > 7 * 1024 * 1024) {
            return res.status(400).json({
                message: "Profile image is too large.",
            });
        }

        const uploadResponse = await cloudinary.uploader.upload(
            profilePic,
            {
                resource_type: "image",
            }
        );

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            {
                profilePic: uploadResponse.secure_url,
            },
            {
                new: true,
                runValidators: true,
            }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found.",
            });
        }

        res.status(200).json(updatedUser);
    } catch (error) {
        console.error("Error in updateProfile controller:", error.message);

        res.status(500).json({
            message: "Internal server error",
        });
    }
};

export const checkAuth = (req, res) => {
    res.status(200).json(req.user);
};