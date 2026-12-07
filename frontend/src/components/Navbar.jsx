
import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore.js";
import {
    Settings,
    MessageSquare,
    LogOut,
    Sun,
    Moon,
    Loader2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useThemeStore } from "../store/useThemeStore.js";

const Navbar = () => {
    const { logout, authUser } = useAuthStore();
    const { theme, setTheme } = useThemeStore();

    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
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

    return (
        <header
            className="border-b border-base-300 fixed w-full top-0 z-40
            backdrop-blur-lg bg-base-100/80"
        >
            <div className="container mx-auto px-4 h-16">
                <div className="flex items-center justify-between h-full">
                    {/* Logo */}
                    <div className="flex items-center gap-8">
                        <Link
                            to="/"
                            className="flex items-center gap-2.5 hover:opacity-80 transition-all"
                        >
                            <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center">
                                <MessageSquare className="size-5 text-primary" />
                            </div>

                            <h1 className="text-lg font-bold">
                                Chatty
                            </h1>
                        </Link>
                    </div>

                    {/* Navigation actions */}
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={toggleTheme}
                            className="btn btn-sm transition-colors"
                            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                            title="Toggle theme"
                        >
                            {theme === "dark" ? (
                                <Sun className="size-4" />
                            ) : (
                                <Moon className="size-4" />
                            )}
                        </button>

                        <Link
                            to="/settings"
                            className="btn btn-sm gap-2 transition-colors"
                        >
                            <Settings className="size-4" />
                            <span className="hidden sm:inline">
                                Settings
                            </span>
                        </Link>

                        {authUser && (
                            <>
                                <Link
                                    to="/profile"
                                    className="btn btn-sm gap-2"
                                >
                                    <img
                                        src={authUser.profilePic || "/avatar.png"}
                                        alt=""
                                        className="size-5 rounded-full object-cover"
                                    />

                                    <span className="hidden sm:inline">
                                        {authUser.fullName}
                                    </span>
                                </Link>

                                <button
                                    type="button"
                                    className="flex gap-2 items-center btn btn-sm btn-ghost"
                                    onClick={handleLogout}
                                    disabled={isLoggingOut}
                                    aria-label="Log out"
                                >
                                    {isLoggingOut ? (
                                        <Loader2 className="size-5 animate-spin" />
                                    ) : (
                                        <LogOut className="size-5" />
                                    )}

                                    <span className="hidden sm:inline">
                                        {isLoggingOut ? "Logging out..." : "Logout"}
                                    </span>
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;