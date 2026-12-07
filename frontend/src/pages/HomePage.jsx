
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
        <main className="min-h-screen bg-base-200">
            <div className="flex items-center justify-center pt-20 px-4 pb-4">
                <div className="bg-base-100 rounded-lg shadow-cl w-full max-w-6xl h-[calc(100vh-6rem)] min-h-[400px]">
                    <div className="flex h-full min-h-0 rounded-lg overflow-hidden">
                        <Sidebar />

                        <div className="flex flex-1 min-w-0 min-h-0">
                            {selectedConversation ? (
                                <ChatContainer />
                            ) : (
                                <NoChatSelected />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default HomePage;