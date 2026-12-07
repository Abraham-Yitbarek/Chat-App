
import { useEffect } from "react";
import { useChatStore } from "../store/useChatStore.js";
import { useAuthStore } from "../store/useAuthStore.js";

import Sidebar from "../components/Sidebar.jsx";
import NoChatSelected from "../components/NoChatSelected.jsx";
import ChatContainer from "../components/ChatContainer.jsx";

const HomePage = () => {
    const authUser = useAuthStore((state) => state.authUser);

    const selectedConversation = useChatStore(
        (state) => state.selectedConversation
    );

    const getConversations = useChatStore(
        (state) => state.getConversations
    );

    const getUsers = useChatStore((state) => state.getUsers);

    useEffect(() => {
        if (!authUser?._id) return;

        getConversations();
        getUsers();
    }, [authUser?._id, getConversations, getUsers]);

    return (
        <main className="h-full min-h-0 w-full overflow-hidden bg-base-200">
            <div className="h-full min-h-0 w-full px-3 py-3 sm:px-5 sm:py-5 lg:px-7 lg:py-6">
                <div className="relative flex h-full min-h-0 w-full overflow-hidden rounded-2xl border border-base-300/60 bg-base-100 shadow-xl">

                    {/* Subtle background decoration */}
                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                        <div className="absolute -left-32 -top-32 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
                        <div className="absolute -bottom-40 -right-32 h-80 w-80 rounded-full bg-secondary/5 blur-3xl" />
                    </div>

                    {/* Main content */}
                    <div className="relative z-10 flex h-full min-h-0 w-full overflow-hidden">
                        <Sidebar />

                        <section className="flex min-h-0 min-w-0 flex-1 overflow-hidden">
                            {selectedConversation ? (
                                <ChatContainer />
                            ) : (
                                <NoChatSelected />
                            )}
                        </section>
                    </div>

                </div>
            </div>
        </main>
    );
};

export default HomePage;