
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
    Settings,
    MessageSquare,
    LogOut,
    Sun,
    Moon,
    Loader2,
    ChevronDown,
    Sparkles,
    Home,
    UserRound,
} from "lucide-react";

import { useAuthStore } from "../store/useAuthStore.js";
import { useThemeStore } from "../store/useThemeStore.js";

const Navbar = () => {
    const { logout, authUser } = useAuthStore();
    const { theme, setTheme } = useThemeStore();
    const location = useLocation();

    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [isThemeAnimating, setIsThemeAnimating] = useState(false);

    const isDark = theme === "dark";

    const isHomePage = location.pathname === "/";
    const isSettingsPage = location.pathname === "/settings";
    const isProfilePage = location.pathname === "/profile";

    const toggleTheme = () => {
        if (isThemeAnimating) return;

        setIsThemeAnimating(true);
        setTheme(isDark ? "light" : "dark");

        window.setTimeout(() => {
            setIsThemeAnimating(false);
        }, 350);
    };

    const handleLogout = async () => {
        if (isLoggingOut) return;

        setIsLoggingOut(true);

        try {
            await logout();
        } finally {
            setIsLoggingOut(false);
        }
    };

    const navLinkClass = (active) =>
        `group relative flex h-10 items-center justify-center gap-2 overflow-hidden rounded-xl px-3 text-sm font-semibold transition-all duration-300 sm:h-11 sm:px-4 ${
            active
                ? "bg-primary/10 text-primary shadow-sm"
                : "text-base-content/60 hover:bg-base-200/80 hover:text-base-content"
        }`;

    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-base-300/60 bg-base-100/85 shadow-lg shadow-base-content/[0.025] backdrop-blur-2xl">

            {/* Animated top accent */}
            <div className="absolute inset-x-0 top-0 h-[2px] overflow-hidden">
                <div className="h-full w-1/3 animate-[navbarGlow_5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
            </div>

            <div className="relative mx-auto flex h-16 w-full items-center justify-between px-3 sm:h-[72px] sm:px-5 lg:px-8">

                {/* BRAND */}
                <Link
                    to="/"
                    aria-label="Chatty home"
                    className="group flex min-w-0 items-center gap-2.5 outline-none sm:gap-3"
                >
                    <div className="relative">
                        {/* Logo glow */}
                        <div className="absolute -inset-2 rounded-2xl bg-primary/20 opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-100" />

                        {/* Logo */}
                        <div className="relative flex size-10 items-center justify-center rounded-[15px] bg-primary text-primary-content shadow-lg shadow-primary/20 transition-all duration-300 group-hover:-translate-y-1 group-hover:rotate-[-5deg] group-hover:rounded-xl group-hover:shadow-primary/30 sm:size-11">
                            <MessageSquare
                                className="size-5 transition-transform duration-300 group-hover:scale-110"
                                strokeWidth={2.2}
                            />

                            {/* Online indicator */}
                            <span className="absolute -right-1 -top-1 flex size-3.5 items-center justify-center rounded-full border-[2.5px] border-base-100 bg-emerald-500">
                                <span className="size-1 rounded-full bg-white" />
                            </span>
                        </div>

                        {/* Orbit decoration */}
                        <span className="pointer-events-none absolute -inset-2 animate-[spin_12s_linear_infinite] rounded-full border border-dashed border-primary/0 transition-colors duration-500 group-hover:border-primary/30" />
                    </div>

                    <div className="flex min-w-0 flex-col">
                        <span className="text-lg font-black leading-tight tracking-tight text-base-content transition-colors group-hover:text-primary sm:text-xl">
                            Chatty<span className="text-primary">.</span>
                        </span>

                        <span className="hidden text-[9px] font-semibold tracking-[0.2em] text-base-content/40 transition-colors group-hover:text-primary/70 sm:block">
                            STAY CONNECTED
                        </span>
                    </div>
                </Link>

                {/* NAVIGATION ACTIONS */}
                <nav className="flex shrink-0 items-center gap-1 sm:gap-2">

                    {/* HOME */}
                    <Link
                        to="/"
                        aria-label="Home"
                        aria-current={isHomePage ? "page" : undefined}
                        title="Home"
                        className={`${navLinkClass(isHomePage)} hidden sm:flex`}
                    >
                        <Home
                            size={18}
                            className="transition-transform duration-300 group-hover:-translate-y-0.5"
                        />

                        <span>Home</span>

                        {isHomePage && (
                            <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-primary" />
                        )}
                    </Link>

                    {/* THEME TOGGLE */}
                    <button
                        type="button"
                        onClick={toggleTheme}
                        disabled={isThemeAnimating}
                        className="group relative flex size-9 items-center justify-center overflow-hidden rounded-xl border border-base-300/60 bg-base-200/50 text-base-content/65 transition-all duration-300 hover:border-primary/40 hover:bg-primary/10 hover:text-primary hover:shadow-md hover:shadow-primary/10 active:scale-90 disabled:cursor-wait sm:size-11"
                        aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
                        title={`Switch to ${isDark ? "light" : "dark"} theme`}
                    >
                        <span className="absolute inset-0 rounded-xl bg-primary/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                        <span className="relative flex items-center justify-center">
                            {isDark ? (
                                <Sun
                                    size={19}
                                    className={`transition-all duration-500 ${
                                        isThemeAnimating
                                            ? "rotate-180 scale-50 opacity-0"
                                            : "rotate-0 scale-100 opacity-100 group-hover:rotate-45"
                                    }`}
                                />
                            ) : (
                                <Moon
                                    size={19}
                                    className={`transition-all duration-500 ${
                                        isThemeAnimating
                                            ? "-rotate-180 scale-50 opacity-0"
                                            : "rotate-0 scale-100 opacity-100 group-hover:-rotate-12"
                                    }`}
                                />
                            )}
                        </span>
                    </button>

                    {/* SETTINGS */}
                    <Link
                        to="/settings"
                        aria-label="Settings"
                        aria-current={isSettingsPage ? "page" : undefined}
                        title="Settings"
                        className={navLinkClass(isSettingsPage)}
                    >
                        <Settings
                            size={18}
                            className="shrink-0 transition-transform duration-500 group-hover:rotate-90"
                        />

                        <span className="hidden sm:inline">Settings</span>

                        {isSettingsPage && (
                            <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-primary" />
                        )}
                    </Link>

                    {authUser && (
                        <>
                            {/* PROFILE */}
                            <Link
                                to="/profile"
                                aria-label="Open profile"
                                aria-current={isProfilePage ? "page" : undefined}
                                title="My profile"
                                className={`group relative ml-0.5 flex h-10 min-w-0 items-center gap-2 overflow-hidden rounded-xl border px-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:ml-1 sm:h-11 sm:gap-2.5 sm:px-3 ${
                                    isProfilePage
                                        ? "border-primary/35 bg-primary/10 shadow-sm shadow-primary/10"
                                        : "border-base-300/60 bg-base-200/40 hover:border-primary/35 hover:bg-primary/5"
                                }`}
                            >
                                {/* Avatar */}
                                <div className="relative shrink-0">
                                    <div className="absolute -inset-1 rounded-full bg-primary/20 opacity-0 blur-sm transition-opacity duration-300 group-hover:opacity-100" />

                                    <img
                                        src={authUser.profilePic || "/avatar.png"}
                                        alt=""
                                        className="relative size-7 rounded-full border border-base-300/70 bg-base-200 object-cover transition-transform duration-300 group-hover:scale-110 sm:size-8"
                                    />

                                    <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-base-100 bg-emerald-500" />
                                </div>

                                {/* Username */}
                                <span className="hidden max-w-28 truncate text-sm font-semibold text-base-content transition-colors group-hover:text-primary sm:block">
                                    {authUser.fullName}
                                </span>

                                <ChevronDown
                                    size={14}
                                    className="hidden shrink-0 text-base-content/40 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-primary sm:block"
                                />

                                {isProfilePage && (
                                    <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-primary" />
                                )}
                            </Link>

                            {/* LOGOUT */}
                            <button
                                type="button"
                                onClick={handleLogout}
                                disabled={isLoggingOut}
                                className="group ml-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl text-base-content/55 transition-all duration-300 hover:bg-error/10 hover:text-error active:scale-90 disabled:cursor-not-allowed disabled:opacity-50 sm:ml-1 sm:size-11"
                                aria-label="Log out"
                                title="Log out"
                            >
                                {isLoggingOut ? (
                                    <Loader2
                                        size={19}
                                        className="animate-spin"
                                    />
                                ) : (
                                    <LogOut
                                        size={19}
                                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                                    />
                                )}
                            </button>
                        </>
                    )}
                </nav>
            </div>

            {/* MOBILE CURRENT PAGE INDICATOR */}
            <div className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full overflow-hidden sm:hidden">
                <div
                    className={`h-full rounded-full bg-primary transition-all duration-500 ${
                        isHomePage
                            ? "w-1/3"
                            : isSettingsPage
                                ? "ml-1/3 w-1/3"
                                : isProfilePage
                                    ? "ml-2/3 w-1/3"
                                    : "w-0"
                    }`}
                />
            </div>
        </header>
    );
};

export default Navbar;