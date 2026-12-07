
import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore.js";
import { Link } from "react-router-dom";
import {
    Eye,
    EyeOff,
    MessageSquare,
    Mail,
    Lock,
    Loader2,
} from "lucide-react";
import AuthImagePattern from "../components/AuthImagePattern";

const LoginPage = () => {
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const { login, isLoggingIn } = useAuthStore();

    const handleSubmit = async (event) => {
        event.preventDefault();

        await login({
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
                                Welcome Back
                            </h1>

                            <p className="text-base-content/60">
                                Sign in to your account
                            </p>
                        </div>
                    </div>

                    {/* Login form */}
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >
                        {/* Email */}
                        <div className="form-control">
                            <label
                                htmlFor="login-email"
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
                                    id="login-email"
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
                                htmlFor="login-password"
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
                                    id="login-password"
                                    type={showPassword ? "text" : "password"}
                                    className="input input-bordered w-full pl-10 pr-12 [&::-ms-reveal]:hidden [&::-ms-clear]:hidden"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={(event) =>
                                        setFormData({
                                            ...formData,
                                            password: event.target.value,
                                        })
                                    }
                                    autoComplete="current-password"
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

                        {/* Submit button */}
                        <button
                            type="submit"
                            className="btn btn-primary w-full"
                            disabled={
                                isLoggingIn ||
                                !formData.email.trim() ||
                                !formData.password
                            }
                        >
                            {isLoggingIn ? (
                                <>
                                    <Loader2 className="size-5 animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                "Sign In"
                            )}
                        </button>
                    </form>

                    {/* Signup link */}
                    <div className="text-center">
                        <p className="text-base-content/60">
                            Don&apos;t have an account?{" "}

                            <Link
                                to="/signup"
                                className="text-primary hover:underline font-medium"
                            >
                                Create Account
                            </Link>
                        </p>
                    </div>
                </div>
            </div>

            {/* Right side */}
            <AuthImagePattern
                title="Welcome back!"
                subtitle="Sign in to continue your conversations and catch up with your contacts."
            />
        </div>
    );
};

export default LoginPage;