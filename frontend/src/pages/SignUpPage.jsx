
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore.js";
import {
    Eye,
    EyeOff,
    MessageSquare,
    User,
    Mail,
    Lock,
    Loader2,
} from "lucide-react";
import AuthImagePattern from "../components/AuthImagePattern";
import toast from "react-hot-toast";

const SignUpPage = () => {
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
    });

    const { signup, isSigningUp } = useAuthStore();

    const validateForm = () => {
        const fullName = formData.fullName.trim();
        const email = formData.email.trim();

        if (!fullName) {
            toast.error("Full name is required.");
            return false;
        }

        if (fullName.length < 2) {
            toast.error("Full name must contain at least 2 characters.");
            return false;
        }

        if (fullName.length > 50) {
            toast.error("Full name cannot exceed 50 characters.");
            return false;
        }

        if (!email) {
            toast.error("Email is required.");
            return false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            toast.error("Please enter a valid email address.");
            return false;
        }

        if (!formData.password) {
            toast.error("Password is required.");
            return false;
        }

        if (formData.password.length < 8) {
            toast.error("Password must be at least 8 characters.");
            return false;
        }

        return true;
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (isSigningUp || !validateForm()) return;

        await signup({
            fullName: formData.fullName.trim(),
            email: formData.email.trim(),
            password: formData.password,
        });
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left side */}
            <div className="flex flex-col justify-center items-center p-6 sm:p-12">
                <div className="w-full max-w-md space-y-8">

                    {/* Logo and heading */}
                    <div className="text-center mb-8">
                        <div className="flex flex-col items-center gap-2 group">
                            <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                <MessageSquare className="size-6 text-primary" />
                            </div>

                            <h1 className="text-2xl font-bold mt-2">
                                Create Account
                            </h1>

                            <p className="text-base-content/60">
                                Get started with your free account
                            </p>
                        </div>
                    </div>

                    {/* Signup form */}
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >
                        {/* Full name */}
                        <div className="form-control">
                            <label
                                htmlFor="signup-name"
                                className="label"
                            >
                                <span className="label-text font-medium">
                                    Full Name
                                </span>
                            </label>

                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
                                    <User
                                        size={20}
                                        className="text-base-content/40"
                                    />
                                </div>

                                <input
                                    id="signup-name"
                                    type="text"
                                    className="input input-bordered w-full pl-10"
                                    placeholder="John Doe"
                                    value={formData.fullName}
                                    onChange={(event) =>
                                        setFormData({
                                            ...formData,
                                            fullName: event.target.value,
                                        })
                                    }
                                    autoComplete="name"
                                    maxLength={50}
                                    required
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div className="form-control">
                            <label
                                htmlFor="signup-email"
                                className="label"
                            >
                                <span className="label-text font-medium">
                                    Email
                                </span>
                            </label>

                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
                                    <Mail
                                        size={20}
                                        className="text-base-content/40"
                                    />
                                </div>

                                <input
                                    id="signup-email"
                                    type="email"
                                    className="input input-bordered w-full pl-10"
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={(event) =>
                                        setFormData({
                                            ...formData,
                                            email: event.target.value,
                                        })
                                    }
                                    autoComplete="email"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="form-control">
                            <label
                                htmlFor="signup-password"
                                className="label"
                            >
                                <span className="label-text font-medium">
                                    Password
                                </span>
                            </label>

                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
                                    <Lock
                                        size={20}
                                        className="text-base-content/40"
                                    />
                                </div>

                                <input
                                    id="signup-password"
                                    type={showPassword ? "text" : "password"}
                                    className="input input-bordered w-full pl-10 pr-12 [&::-ms-reveal]:hidden [&::-ms-clear]:hidden"
                                    placeholder="At least 8 characters"
                                    value={formData.password}
                                    onChange={(event) =>
                                        setFormData({
                                            ...formData,
                                            password: event.target.value,
                                        })
                                    }
                                    autoComplete="new-password"
                                    minLength={8}
                                    required
                                />

                                <button
                                    type="button"
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                    onClick={() =>
                                        setShowPassword((previous) => !previous)
                                    }
                                    aria-label={
                                        showPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                >
                                    {showPassword ? (
                                        <EyeOff className="size-5 text-base-content/40" />
                                    ) : (
                                        <Eye className="size-5 text-base-content/40" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="btn btn-primary w-full"
                            disabled={
                                isSigningUp ||
                                !formData.fullName.trim() ||
                                !formData.email.trim() ||
                                !formData.password
                            }
                        >
                            {isSigningUp ? (
                                <>
                                    <Loader2 className="size-5 animate-spin" />
                                    Creating account...
                                </>
                            ) : (
                                "Create Account"
                            )}
                        </button>
                    </form>

                    {/* Login link */}
                    <div className="text-center">
                        <p className="text-base-content/60">
                            Already have an account?{" "}

                            <Link
                                to="/login"
                                className="text-primary hover:underline font-medium"
                            >
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>
            </div>

            {/* Right side */}
            <AuthImagePattern
                title="Join our community"
                subtitle="Connect with friends, share moments, and stay in touch with your loved ones."
            />
        </div>
    );
};

export default SignUpPage;