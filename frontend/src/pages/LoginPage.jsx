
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
    Sparkles,
    ArrowRight,
    ShieldCheck,
    MessagesSquare,
    Orbit,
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
        <main className="relative isolate grid min-h-screen overflow-hidden bg-base-200 lg:grid-cols-2">

            {/* ATMOSPHERIC BACKGROUND */}
            <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
                <div className="absolute -left-40 -top-40 size-[500px] rounded-full bg-primary/[0.07] blur-[120px]" />
                <div className="absolute -bottom-40 -right-40 size-[500px] rounded-full bg-secondary/[0.07] blur-[130px]" />
            </div>

            {/* ANIMATED GEOMETRY */}
            <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
                <div className="absolute -left-24 top-1/4 size-72 animate-[spin_50s_linear_infinite] rounded-full border border-primary/10" />

                <div className="absolute -left-12 top-[30%] size-48 animate-[spin_35s_linear_infinite_reverse] rounded-full border border-secondary/15" />

                <div className="absolute right-[8%] top-20 hidden size-48 animate-[spin_45s_linear_infinite] rounded-full border border-primary/10 lg:block" />

                <div className="absolute bottom-20 right-[12%] hidden size-3 animate-pulse rounded-full bg-primary/40 shadow-[0_0_25px_rgba(120,140,200,0.5)] lg:block" />

                <div className="absolute left-[30%] top-16 size-2 animate-bounce rounded-full bg-secondary/40" />

                <div className="absolute bottom-[15%] left-[15%] size-2 animate-pulse rounded-full bg-primary/40" />
            </div>

            {/* LEFT SIDE - LOGIN */}
            <section className="relative flex min-h-screen items-center justify-center px-5 py-12 sm:px-10 lg:px-12">

                <div className="relative z-10 w-full max-w-md animate-[fadeIn_0.7s_ease-out]">

                    {/* BRAND */}
                    <div className="mb-10 flex flex-col items-center text-center">

                        <div className="group relative mb-5">
                            <div className="absolute -inset-3 rounded-[2rem] bg-primary/10 opacity-70 blur-xl transition-all duration-500 group-hover:bg-primary/20" />

                            <div className="relative flex size-16 items-center justify-center rounded-[1.4rem] border border-primary/20 bg-base-100/80 text-primary shadow-xl backdrop-blur-xl transition-all duration-500 group-hover:rotate-6 group-hover:scale-105">
                                <MessageSquare size={30} strokeWidth={1.8} />

                                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full border-2 border-base-100 bg-primary">
                                    <Sparkles size={10} className="text-primary-content" />
                                </span>
                            </div>
                        </div>

                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                            <Orbit size={13} />
                            Your conversations await
                        </div>

                        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                            Welcome back
                            <span className="text-primary">.</span>
                        </h1>

                        <p className="mt-3 text-sm leading-6 text-base-content/50">
                            Sign in and reconnect with the people who matter.
                        </p>
                    </div>

                    {/* LOGIN CARD */}
                    <div className="relative overflow-hidden rounded-[2rem] border border-base-300/60 bg-base-100/70 p-6 shadow-2xl shadow-base-content/[0.05] backdrop-blur-2xl sm:p-9">

                        <div className="absolute -right-16 -top-20 size-48 rounded-full border border-primary/10" />

                        <div className="absolute -right-8 -top-12 size-32 rounded-full border border-secondary/10" />

                        <div className="relative">

                            <div className="mb-8">
                                <h2 className="text-xl font-bold tracking-tight">
                                    Sign in to Chatty
                                </h2>

                                <p className="mt-2 text-xs leading-5 text-base-content/45">
                                    Enter your account details to continue.
                                </p>
                            </div>

                            <form
                                onSubmit={handleSubmit}
                                className="space-y-6"
                            >

                                {/* EMAIL */}
                                <div className="form-control">
                                    <label
                                        htmlFor="login-email"
                                        className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-base-content/60"
                                    >
                                        Email address
                                    </label>

                                    <div className="group relative">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-4">
                                            <Mail
                                                size={19}
                                                className="text-base-content/35 transition-colors group-focus-within:text-primary"
                                            />
                                        </div>

                                        <input
                                            id="login-email"
                                            type="email"
                                            className="input input-bordered h-14 w-full rounded-2xl border-base-300/70 bg-base-200/40 pl-12 pr-4 text-sm outline-none transition-all duration-300 placeholder:text-base-content/30 focus:border-primary/60 focus:bg-base-100 focus:outline-none focus:ring-4 focus:ring-primary/10"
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
                                    <div className="mb-2 flex items-center justify-between">
                                        <label
                                            htmlFor="login-password"
                                            className="text-xs font-bold uppercase tracking-[0.12em] text-base-content/60"
                                        >
                                            Password
                                        </label>

                                        <ShieldCheck
                                            size={15}
                                            className="text-base-content/30"
                                        />
                                    </div>

                                    <div className="group relative">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-4">
                                            <Lock
                                                size={19}
                                                className="text-base-content/35 transition-colors group-focus-within:text-primary"
                                            />
                                        </div>

                                        <input
                                            id="login-password"
                                            type={showPassword ? "text" : "password"}
                                            className="input input-bordered h-14 w-full rounded-2xl border-base-300/70 bg-base-200/40 pl-12 pr-14 text-sm outline-none transition-all duration-300 placeholder:text-base-content/30 focus:border-primary/60 focus:bg-base-100 focus:outline-none focus:ring-4 focus:ring-primary/10 [&::-ms-clear]:hidden [&::-ms-reveal]:hidden"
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
                                            className="absolute inset-y-0 right-0 z-10 flex items-center px-4 text-base-content/35 transition-colors hover:text-primary"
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
                                                <EyeOff size={19} />
                                            ) : (
                                                <Eye size={19} />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* SUBMIT */}
                                <button
                                    type="submit"
                                    className="group relative flex h-14 w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-primary px-5 text-sm font-bold text-primary-content shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/25 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
                                    disabled={
                                        isLoggingIn ||
                                        !formData.email.trim() ||
                                        !formData.password
                                    }
                                >
                                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                                    {isLoggingIn ? (
                                        <>
                                            <Loader2 size={20} className="animate-spin" />
                                            Signing in...
                                        </>
                                    ) : (
                                        <>
                                            Sign in to your account
                                            <ArrowRight
                                                size={19}
                                                className="transition-transform duration-300 group-hover:translate-x-1"
                                            />
                                        </>
                                    )}
                                </button>
                            </form>

                            {/* DIVIDER */}
                            <div className="my-7 flex items-center gap-4">
                                <div className="h-px flex-1 bg-base-300/70" />

                                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-base-content/30">
                                    New to Chatty?
                                </span>

                                <div className="h-px flex-1 bg-base-300/70" />
                            </div>

                            {/* SIGNUP */}
                            <Link
                                to="/signup"
                                className="group flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-base-300/70 bg-base-200/30 text-sm font-semibold text-base-content/70 transition-all duration-300 hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                            >
                                Create your account
                                <ArrowRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </Link>
                        </div>
                    </div>

                    {/* FOOTER */}
                    <div className="mt-7 flex items-center justify-center gap-2 text-center text-[10px] font-medium uppercase tracking-[0.15em] text-base-content/30">
                        <ShieldCheck size={14} />
                        Your conversations stay yours
                    </div>
                </div>
            </section>

            {/* RIGHT SIDE - EXISTING AUTH PATTERN */}
            <section className="relative hidden min-h-screen overflow-hidden lg:block">
                <div className="absolute inset-0 bg-primary/[0.025]" />

                <div className="absolute inset-0">
                    <div className="absolute right-10 top-20 size-64 animate-[spin_55s_linear_infinite] rounded-full border border-primary/10" />

                    <div className="absolute right-24 top-36 size-36 animate-[spin_40s_linear_infinite_reverse] rounded-full border border-secondary/15" />

                    <div className="absolute bottom-20 left-12 size-80 rounded-full bg-primary/[0.04] blur-[100px]" />
                </div>

                <div className="relative z-10 flex min-h-screen items-center justify-center p-8 xl:p-12">
                    <div className="w-full max-w-xl">
                        <AuthImagePattern
                            title="Welcome back!"
                            subtitle="Sign in to continue your conversations and catch up with your contacts."
                        />

                        <div className="mt-10 grid grid-cols-2 gap-4">
                            <div className="rounded-2xl border border-base-300/50 bg-base-100/50 p-5 backdrop-blur-xl">
                                <MessagesSquare
                                    size={22}
                                    className="mb-3 text-primary"
                                />

                                <p className="text-sm font-bold">
                                    Stay connected
                                </p>

                                <p className="mt-1 text-xs leading-5 text-base-content/45">
                                    Pick up where your conversations left off.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-base-300/50 bg-base-100/50 p-5 backdrop-blur-xl">
                                <Sparkles
                                    size={22}
                                    className="mb-3 text-primary"
                                />

                                <p className="text-sm font-bold">
                                    Your space
                                </p>

                                <p className="mt-1 text-xs leading-5 text-base-content/45">
                                    Enjoy a personal and comfortable chat experience.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default LoginPage;