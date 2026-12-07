
import { useState } from "react";
import {
    MessageSquare,
    Users,
    Plus,
    X,
    Sparkles,
    MessagesSquare,
    ArrowRight,
    Check,
    Loader2,
    ShieldCheck,
    Image,
} from "lucide-react";
import { useChatStore } from "../store/useChatStore.js";
import toast from "react-hot-toast";
import ThreeBackground from "./ThreeBackground.jsx";

const MAX_GROUP_PARTICIPANTS = 99;

const NoChatSelected = () => {
    const { users, createGroupConversation } = useChatStore();

    const [showGroupForm, setShowGroupForm] = useState(false);
    const [groupName, setGroupName] = useState("");
    const [selectedParticipants, setSelectedParticipants] = useState([]);
    const [isCreating, setIsCreating] = useState(false);

    const resetGroupForm = () => {
        setGroupName("");
        setSelectedParticipants([]);
        setShowGroupForm(false);
    };

    const toggleParticipant = (userId) => {
        setSelectedParticipants((current) => {
            if (current.includes(userId)) {
                return current.filter((id) => id !== userId);
            }

            if (current.length >= MAX_GROUP_PARTICIPANTS) {
                toast.error(
                    "A group can have a maximum of 100 members, including you."
                );
                return current;
            }

            return [...current, userId];
        });
    };

    const handleCreateGroup = async (event) => {
        event.preventDefault();

        if (isCreating) return;

        const trimmedName = groupName.trim();

        if (!trimmedName) {
            toast.error("Please enter a group name.");
            return;
        }

        if (trimmedName.length > 60) {
            toast.error("Group name cannot exceed 60 characters.");
            return;
        }

        if (selectedParticipants.length === 0) {
            toast.error("Please select at least one participant.");
            return;
        }

        setIsCreating(true);

        try {
            const conversation = await createGroupConversation({
                name: trimmedName,
                participants: selectedParticipants,
            });

            if (conversation) {
                resetGroupForm();
            }
        } finally {
            setIsCreating(false);
        }
    };

    return (
        <section className="relative isolate flex min-h-0 min-w-0 flex-1 flex-col items-center justify-start overflow-x-hidden overflow-y-auto bg-base-200/30 px-4 py-3 sm:px-6">

            {/* Animated 2D Three.js background */}
            <ThreeBackground />

            {/* Background overlay */}
            <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-primary/[0.025] via-transparent to-secondary/[0.04]" />

            {!showGroupForm ? (
                <div className="relative z-10 flex w-full max-w-2xl shrink-0 flex-col items-center py-2 text-center animate-in fade-in duration-700">

                    {/* Hero illustration */}
                    <div className="relative mb-4 flex size-28 shrink-0 items-center justify-center sm:size-32">
                        <div className="absolute inset-2 rotate-12 rounded-[2rem] border border-primary/10 bg-primary/[0.035] animate-[spin_35s_linear_infinite]" />

                        <div className="absolute inset-5 -rotate-12 rounded-[1.75rem] border border-primary/15 bg-primary/[0.04]" />

                        <div className="absolute inset-8 rounded-2xl bg-primary/10 blur-xl" />

                        <div className="relative flex size-16 items-center justify-center rounded-2xl border border-primary/20 bg-base-100/90 text-primary shadow-xl shadow-primary/10 backdrop-blur-xl sm:size-[72px]">
                            <MessagesSquare size={32} strokeWidth={1.5} />
                        </div>

                        <div className="absolute right-0 top-2 flex size-9 items-center justify-center rounded-xl border border-base-300/70 bg-base-100/90 text-primary shadow-lg backdrop-blur-md animate-bounce [animation-duration:4s]">
                            <Sparkles size={17} />
                        </div>

                        <div className="absolute bottom-1 left-0 flex size-9 items-center justify-center rounded-xl border border-base-300/70 bg-base-100/90 text-primary shadow-lg backdrop-blur-md animate-bounce [animation-duration:5s]">
                            <MessageSquare size={17} />
                        </div>

                        <div className="absolute bottom-2 right-1 size-2.5 rounded-full bg-primary/60 shadow-lg shadow-primary/30" />
                    </div>

                    {/* Welcome heading */}
                    <div className="w-full">
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/[0.06] px-3.5 py-1.5 text-[9px] font-bold tracking-[0.18em] text-primary sm:text-[10px]">
                            <span className="relative flex size-2">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-40" />
                                <span className="relative inline-flex size-2 rounded-full bg-primary" />
                            </span>
                            YOUR SPACE TO CONNECT
                        </div>

                        <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                            Conversations
                            <span className="mt-1 block bg-gradient-to-r from-primary via-primary/75 to-secondary bg-clip-text text-transparent">
                                made meaningful.
                            </span>
                        </h2>

                        <p className="mx-auto mt-3 max-w-md text-xs leading-6 text-base-content/55 sm:text-sm">
                            Your people, your moments, your conversations.
                            Everything starts with a simple hello.
                        </p>
                    </div>

                    {/* Create group button */}
                    <div className="mt-5">
                        <button
                            type="button"
                            onClick={() => setShowGroupForm(true)}
                            className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-primary px-6 py-3 text-sm font-bold text-primary-content shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/25 active:translate-y-0"
                        >
                            <span className="flex size-8 items-center justify-center rounded-xl bg-white/15">
                                <Plus size={18} />
                            </span>

                            Create a group

                            <ArrowRight
                                size={17}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </button>
                    </div>

                    {/* Feature cards */}
                    <div className="mt-7 grid w-full grid-cols-1 gap-3 text-left sm:grid-cols-3">

                        {/* Private chats */}
                        <div className="group min-w-0 rounded-2xl border border-base-300/60 bg-base-100/75 p-4 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
                            <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                                <MessageSquare size={19} />
                            </div>

                            <h3 className="text-sm font-bold leading-5">
                                Private chats
                            </h3>

                            <p className="mt-1.5 text-xs leading-5 text-base-content/45">
                                Enjoy personal conversations with your friends.
                            </p>
                        </div>

                        {/* Group chats */}
                        <div className="group min-w-0 rounded-2xl border border-base-300/60 bg-base-100/75 p-4 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
                            <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-secondary/10 text-secondary transition-transform duration-300 group-hover:scale-110">
                                <Users size={19} />
                            </div>

                            <h3 className="text-sm font-bold leading-5">
                                Group together
                            </h3>

                            <p className="mt-1.5 text-xs leading-5 text-base-content/45">
                                Bring your favorite people into one space.
                            </p>
                        </div>

                        {/* Share moments */}
                        <div className="group min-w-0 rounded-2xl border border-base-300/60 bg-base-100/75 p-4 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
                            <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-accent/10 text-accent transition-transform duration-300 group-hover:scale-110">
                                <Image size={19} />
                            </div>

                            <h3 className="text-sm font-bold leading-5">
                                Share your moments
                            </h3>

                            <p className="mt-1.5 text-xs leading-5 text-base-content/45">
                                Keep your conversations expressive and personal.
                            </p>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-5 flex items-center justify-center gap-2 pb-3 text-[11px] text-base-content/35">
                        <ShieldCheck size={14} />
                        A little space for the people who matter
                    </div>
                </div>
            ) : (
                /* Group creation form */
                <div className="relative z-10 w-full max-w-md shrink-0 py-3 animate-in fade-in slide-in-from-bottom-3 duration-300">
                    <form
                        onSubmit={handleCreateGroup}
                        className="overflow-hidden rounded-[2rem] border border-base-300/70 bg-base-100/90 shadow-2xl shadow-base-content/10 backdrop-blur-xl"
                    >
                        {/* Form header */}
                        <div className="relative overflow-hidden border-b border-base-300/60 bg-primary/[0.06] p-5 sm:p-6">
                            <div className="absolute -right-8 -top-12 size-40 rounded-full border border-primary/10 bg-primary/[0.04]" />

                            <div className="relative flex items-start justify-between">
                                <div>
                                    <div className="mb-3 flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-sm">
                                        <Users size={23} />
                                    </div>

                                    <h3 className="text-xl font-extrabold tracking-tight">
                                        Create your group
                                    </h3>

                                    <p className="mt-1.5 text-xs text-base-content/50 sm:text-sm">
                                        Good things happen when people connect.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={resetGroupForm}
                                    disabled={isCreating}
                                    aria-label="Close group creation"
                                    className="flex size-9 items-center justify-center rounded-xl border border-base-300/60 bg-base-100/70 text-base-content/50 transition-all hover:bg-base-200 hover:text-base-content disabled:opacity-40"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Form fields */}
                        <div className="space-y-5 p-5 sm:p-6">

                            {/* Group name */}
                            <div>
                                <label
                                    htmlFor="group-name"
                                    className="mb-2 block text-sm font-bold"
                                >
                                    Group name
                                </label>

                                <input
                                    id="group-name"
                                    type="text"
                                    value={groupName}
                                    onChange={(event) =>
                                        setGroupName(event.target.value)
                                    }
                                    placeholder="e.g. Weekend plans"
                                    maxLength={60}
                                    className="w-full rounded-xl border border-base-300 bg-base-200/50 px-4 py-3 text-sm outline-none transition-all placeholder:text-base-content/35 focus:border-primary/50 focus:bg-base-100 focus:ring-4 focus:ring-primary/10"
                                    required
                                />

                                <p className="mt-2 text-right text-xs text-base-content/40">
                                    {groupName.length}/60 characters
                                </p>
                            </div>

                            {/* Participants */}
                            <div>
                                <div className="mb-2 flex items-center justify-between">
                                    <label className="text-sm font-bold">
                                        Add participants
                                    </label>

                                    <span className="rounded-full border border-primary/15 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                                        {selectedParticipants.length} selected
                                    </span>
                                </div>

                                <p className="mb-3 text-xs leading-5 text-base-content/45">
                                    Choose people to join your group. Maximum
                                    100 members, including you.
                                </p>

                                <div className="chat-scrollbar max-h-56 space-y-1 overflow-y-auto rounded-2xl border border-base-300/70 bg-base-200/30 p-2">
                                    {users.map((user) => {
                                        const isSelected =
                                            selectedParticipants.includes(user._id);

                                        const isDisabled =
                                            isCreating ||
                                            (
                                                selectedParticipants.length >=
                                                    MAX_GROUP_PARTICIPANTS &&
                                                !isSelected
                                            );

                                        return (
                                            <label
                                                key={user._id}
                                                className={`flex items-center gap-3 rounded-xl p-3 transition-all duration-200 ${
                                                    isSelected
                                                        ? "bg-primary/10"
                                                        : "hover:bg-base-200"
                                                } ${
                                                    isDisabled
                                                        ? "cursor-not-allowed opacity-40"
                                                        : "cursor-pointer"
                                                }`}
                                            >
                                                <img
                                                    src={user.profilePic || "/avatar.png"}
                                                    alt={user.fullName}
                                                    className="size-9 rounded-full border border-base-300/60 object-cover"
                                                />

                                                <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                                                    {user.fullName}
                                                </span>

                                                <input
                                                    type="checkbox"
                                                    checked={isSelected}
                                                    onChange={() =>
                                                        toggleParticipant(user._id)
                                                    }
                                                    disabled={isDisabled}
                                                    className="checkbox checkbox-sm checkbox-primary"
                                                />

                                                {isSelected && (
                                                    <Check
                                                        size={15}
                                                        className="text-primary"
                                                    />
                                                )}
                                            </label>
                                        );
                                    })}

                                    {users.length === 0 && (
                                        <p className="py-8 text-center text-sm text-base-content/45">
                                            No other users available.
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={
                                    isCreating ||
                                    !groupName.trim() ||
                                    selectedParticipants.length === 0
                                }
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-content shadow-lg shadow-primary/15 transition-all hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
                            >
                                {isCreating ? (
                                    <>
                                        <Loader2
                                            size={18}
                                            className="animate-spin"
                                        />
                                        Creating group...
                                    </>
                                ) : (
                                    <>
                                        <Plus size={18} />
                                        Create group
                                        <ArrowRight size={16} />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </section>
    );
};

export default NoChatSelected;