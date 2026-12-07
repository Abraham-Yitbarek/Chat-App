
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    Eye,
    EyeOff,
    MessageSquare,
    User,
    Mail,
    Lock,
    Loader2,
    Sparkles,
    ArrowRight,
    ShieldCheck,
    MessagesSquare,
    Orbit,
    CheckCircle2,
} from "lucide-react";

import { useAuthStore } from "../store/useAuthStore.js";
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
        <main className="relative isolate flex h-full min-h-0 w-full overflow-hidden bg-base-200">
            {/* BACKGROUND */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -left-40 -top-40 size-[400px] rounded-full bg-primary/[0.07] blur-[100px]" />
                <div className="absolute -bottom-40 -right-40 size-[400px] rounded-full bg-secondary/[0.07] blur-[110px]" />
                <div className="absolute left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.025] blur-[100px]" />
            </div>

            {/* DECORATIVE GEOMETRY */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -left-24 top-1/4 size-64 animate-[spin_55s_linear_infinite] rounded-full border border-primary/10" />
                <div className="absolute -left-12 top-[30%] size-40 animate-[spin_38s_linear_infinite_reverse] rounded-full border border-secondary/15" />
                <div className="absolute right-[8%] top-10 hidden size-40 animate-[spin_50s_linear_infinite] rounded-full border border-primary/10 lg:block" />
                <div className="absolute bottom-10 right-[12%] hidden size-3 animate-pulse rounded-full bg-primary/40 lg:block" />
                <div className="absolute left-[30%] top-10 size-2 animate-bounce rounded-full bg-secondary/40" />
            </div>

            {/* SIGNUP SIDE */}
            <section className="relative flex h-full min-h-0 min-w-0 flex-1 items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
                <div className="flex w-full max-w-[430px] flex-col justify-center py-1">

                    {/* BRAND */}
                    <div className="mb-2 flex shrink-0 flex-col items-center text-center">
                        <div className="group relative mb-2">
                            <div className="absolute -inset-2 rounded-[1.5rem] bg-primary/10 blur-lg transition-all duration-500 group-hover:bg-primary/20" />

                            <div className="relative flex size-12 items-center justify-center rounded-[1.1rem] border border-primary/20 bg-base-100/80 text-primary shadow-lg backdrop-blur-xl transition-all duration-500 group-hover:rotate-6">
                                <MessageSquare size={24} strokeWidth={1.8} />

                                <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full border-2 border-base-100 bg-primary">
                                    <Sparkles size={8} className="text-primary-content" />
                                </span>
                            </div>
                        </div>

                        <div className="mb-1 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-primary">
                            <Orbit size={11} />
                            Start something meaningful
                        </div>

                        <h1 className="text-2xl font-black tracking-tight">
                            Create account<span className="text-primary">.</span>
                        </h1>

                        <p className="mt-1 text-xs leading-4 text-base-content/50">
                            Join Chatty and make every conversation count.
                        </p>
                    </div>

                    {/* SIGNUP CARD */}
                    <div className="relative shrink-0 overflow-hidden rounded-[1.6rem] border border-base-300/60 bg-base-100/75 p-4 shadow-2xl shadow-base-content/[0.05] backdrop-blur-2xl sm:p-5">
                        <div className="pointer-events-none absolute -right-12 -top-16 size-36 rounded-full border border-primary/10" />
                        <div className="pointer-events-none absolute -right-6 -top-10 size-24 rounded-full border border-secondary/10" />

                        <div className="relative">
                            {/* CARD HEADING */}
                            <div className="mb-3">
                                <div className="mb-1 flex items-center gap-2">
                                    <span className="size-1.5 rounded-full bg-primary" />

                                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-primary">
                                        Account registration
                                    </span>
                                </div>

                                <h2 className="text-lg font-bold tracking-tight">
                                    Get started with Chatty
                                </h2>

                                <p className="mt-1 text-xs leading-4 text-base-content/45">
                                    Create your account and join the conversation.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-2.5">
                                {/* FULL NAME */}
                                <div className="form-control">
                                    <label
                                        htmlFor="signup-name"
                                        className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.12em] text-base-content/60"
                                    >
                                        Full name
                                    </label>

                                    <div className="group relative">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-3">
                                            <User size={17} className="text-base-content/35 transition-colors group-focus-within:text-primary" />
                                        </div>

                                        <input
                                            id="signup-name"
                                            type="text"
                                            className="input input-bordered h-11 min-h-11 w-full rounded-xl border-base-300/70 bg-base-200/40 pl-10 pr-3 text-sm outline-none transition-all duration-300 placeholder:text-base-content/30 focus:border-primary/60 focus:bg-base-100 focus:outline-none focus:ring-4 focus:ring-primary/10"
                                            placeholder="Your full name"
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

                                {/* EMAIL */}
                                <div className="form-control">
                                    <label
                                        htmlFor="signup-email"
                                        className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.12em] text-base-content/60"
                                    >
                                        Email address
                                    </label>

                                    <div className="group relative">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-3">
                                            <Mail size={17} className="text-base-content/35 transition-colors group-focus-within:text-primary" />
                                        </div>

                                        <input
                                            id="signup-email"
                                            type="email"
                                            className="input input-bordered h-11 min-h-11 w-full rounded-xl border-base-300/70 bg-base-200/40 pl-10 pr-3 text-sm outline-none transition-all duration-300 placeholder:text-base-content/30 focus:border-primary/60 focus:bg-base-100 focus:outline-none focus:ring-4 focus:ring-primary/10"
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

                                {/* PASSWORD */}
                                <div className="form-control">
                                    <div className="mb-1.5 flex items-center justify-between">
                                        <label
                                            htmlFor="signup-password"
                                            className="text-[10px] font-bold uppercase tracking-[0.12em] text-base-content/60"
                                        >
                                            Password
                                        </label>

                                        <ShieldCheck size={14} className="text-base-content/30" />
                                    </div>

                                    <div className="group relative">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-3">
                                            <Lock size={17} className="text-base-content/35 transition-colors group-focus-within:text-primary" />
                                        </div>

                                        <input
                                            id="signup-password"
                                            type={showPassword ? "text" : "password"}
                                            className="input input-bordered h-11 min-h-11 w-full rounded-xl border-base-300/70 bg-base-200/40 pl-10 pr-12 text-sm outline-none transition-all duration-300 placeholder:text-base-content/30 focus:border-primary/60 focus:bg-base-100 focus:outline-none focus:ring-4 focus:ring-primary/10 [&::-ms-clear]:hidden [&::-ms-reveal]:hidden"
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
                                            className="absolute inset-y-0 right-0 z-10 flex items-center px-3 text-base-content/35 transition-colors hover:text-primary"
                                            onClick={() =>
                                                setShowPassword((previous) => !previous)
                                            }
                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                        >
                                            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                                        </button>
                                    </div>
                                </div>

                                {/* SUBMIT */}
                                <button
                                    type="submit"
                                    className="group relative mt-1 flex h-11 w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-primary px-4 text-sm font-bold text-primary-content shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
                                    disabled={
                                        isSigningUp ||
                                        !formData.fullName.trim() ||
                                        !formData.email.trim() ||
                                        !formData.password
                                    }
                                >
                                    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                                    {isSigningUp ? (
                                        <>
                                            <Loader2 size={17} className="animate-spin" />
                                            Creating account...
                                        </>
                                    ) : (
                                        <>
                                            Create your account
                                            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                                        </>
                                    )}
                                </button>
                            </form>

                            {/* DIVIDER */}
                            <div className="my-3 flex items-center gap-3">
                                <div className="h-px flex-1 bg-base-300/70" />

                                <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-base-content/30">
                                    Already a member?
                                </span>

                                <div className="h-px flex-1 bg-base-300/70" />
                            </div>

                            {/* LOGIN */}
                            <Link
                                to="/login"
                                className="group flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-base-300/70 bg-base-200/30 text-sm font-semibold text-base-content/70 transition-all duration-300 hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                            >
                                Sign in to your account
                                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                            </Link>
                        </div>
                    </div>

                    {/* SECURITY FOOTER */}
                    <div className="mt-2 flex shrink-0 items-center justify-center gap-2 text-center text-[8px] font-medium uppercase tracking-[0.15em] text-base-content/30">
                        <CheckCircle2 size={11} />
                        Your journey starts with a conversation
                    </div>
                </div>
            </section>

            {/* RIGHT SIDE */}
            <section className="relative hidden h-full min-h-0 min-w-0 flex-1 items-center justify-center overflow-hidden border-l border-base-300/20 lg:flex">
                <div className="absolute inset-0 bg-primary/[0.025]" />

                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute right-10 top-10 size-52 animate-[spin_55s_linear_infinite] rounded-full border border-primary/10 xl:size-60" />
                    <div className="absolute right-24 top-24 size-32 animate-[spin_40s_linear_infinite_reverse] rounded-full border border-secondary/15" />
                    <div className="absolute bottom-10 left-10 size-64 rounded-full bg-primary/[0.04] blur-[90px]" />
                </div>

                <div className="relative z-10 flex w-full items-center justify-center px-4 py-3 xl:px-8">
                    <div className="w-full max-w-lg">
                        <AuthImagePattern
                            title="Join our community"
                            subtitle="Create an account and start connecting with the people who matter."
                        />

                        <div className="mt-4 grid grid-cols-2 gap-3">
                            <div className="rounded-2xl border border-base-300/50 bg-base-100/50 p-3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg xl:p-4">
                                <MessagesSquare size={20} className="mb-2 text-primary" />

                                <p className="text-xs font-bold">
                                    Meaningful connections
                                </p>

                                <p className="mt-1 text-[10px] leading-4 text-base-content/45">
                                    Bring your conversations together.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-base-300/50 bg-base-100/50 p-3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg xl:p-4">
                                <Sparkles size={20} className="mb-2 text-primary" />

                                <p className="text-xs font-bold">
                                    A fresh beginning
                                </p>

                                <p className="mt-1 text-[10px] leading-4 text-base-content/45">
                                    Discover a better way to stay connected.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default SignUpPage;