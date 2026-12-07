
import "./App.css";

import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Loader } from "lucide-react";
import { Toaster } from "react-hot-toast";

import Navbar from "./components/Navbar";

import HomePage from "./pages/HomePage";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import SettingsPage from "./pages/SettingsPage";
import ProfilePage from "./pages/ProfilePage";

import { useAuthStore } from "./store/useAuthStore.js";

const App = () => {
    const authUser = useAuthStore((state) => state.authUser);
    const checkAuth = useAuthStore((state) => state.checkAuth);
    const isCheckingAuth = useAuthStore(
        (state) => state.isCheckingAuth
    );

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    if (isCheckingAuth) {
        return (
            <div className="flex h-dvh w-full items-center justify-center overflow-hidden">
                <Loader className="size-10 animate-spin" />
            </div>
        );
    }

    return (
        <div className="flex h-dvh w-full flex-col overflow-hidden">
            <div className="z-50 shrink-0">
                <Navbar />
            </div>

            <div className="min-h-0 flex-1 overflow-hidden">
                <Routes>
                    <Route
                        path="/"
                        element={
                            authUser
                                ? <HomePage />
                                : <Navigate to="/login" replace />
                        }
                    />

                    <Route
                        path="/signup"
                        element={
                            !authUser
                                ? <SignUpPage />
                                : <Navigate to="/" replace />
                        }
                    />

                    <Route
                        path="/login"
                        element={
                            !authUser
                                ? <LoginPage />
                                : <Navigate to="/" replace />
                        }
                    />

                    <Route
                        path="/settings"
                        element={<SettingsPage />}
                    />

                    <Route
                        path="/profile"
                        element={
                            authUser
                                ? <ProfilePage />
                                : <Navigate to="/login" replace />
                        }
                    />

                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />
                </Routes>
            </div>

            <Toaster position="top-right" />
        </div>
    );
};

export default App;