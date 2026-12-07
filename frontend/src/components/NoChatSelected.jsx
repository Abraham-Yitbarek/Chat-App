
import { useState } from "react";
import { MessageSquare, Users, Plus, X } from "lucide-react";
import { useChatStore } from "../store/useChatStore.js";
import toast from "react-hot-toast";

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
                toast.error("A group can have a maximum of 100 members, including you.");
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
        <div className="w-full flex flex-1 flex-col items-center justify-center p-6 bg-base-100/50 overflow-y-auto">
            <div className="max-w-md w-full text-center space-y-6">
                <div className="flex justify-center">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                        <MessageSquare className="size-8 text-primary" />
                    </div>
                </div>

                <div>
                    <h2 className="text-2xl font-bold">
                        Welcome to Chatty!
                    </h2>

                    <p className="text-base-content/60 mt-2">
                        Select a conversation or create a new group to start messaging.
                    </p>
                </div>

                {!showGroupForm ? (
                    <button
                        type="button"
                        onClick={() => setShowGroupForm(true)}
                        className="btn btn-primary gap-2"
                    >
                        <Plus className="size-5" />
                        Create a group
                    </button>
                ) : (
                    <form
                        onSubmit={handleCreateGroup}
                        className="text-left bg-base-100 border border-base-300 rounded-xl p-5 space-y-4 shadow-sm"
                    >
                        <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-lg flex items-center gap-2">
                                <Users className="size-5" />
                                New group
                            </h3>

                            <button
                                type="button"
                                onClick={resetGroupForm}
                                disabled={isCreating}
                                className="btn btn-ghost btn-sm btn-circle"
                                aria-label="Close group creation"
                            >
                                <X className="size-4" />
                            </button>
                        </div>

                        <div>
                            <label
                                htmlFor="group-name"
                                className="label"
                            >
                                <span className="label-text font-medium">
                                    Group name
                                </span>
                            </label>

                            <input
                                id="group-name"
                                type="text"
                                value={groupName}
                                onChange={(event) =>
                                    setGroupName(event.target.value)
                                }
                                placeholder="Enter group name"
                                maxLength={60}
                                className="input input-bordered w-full"
                                required
                            />

                            <p className="text-xs text-base-content/50 mt-1 text-right">
                                {groupName.length}/60
                            </p>
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-medium text-sm">
                                    Select participants
                                </span>

                                <span className="text-xs text-base-content/60">
                                    {selectedParticipants.length} selected
                                </span>
                            </div>

                            <p className="text-xs text-base-content/50 mb-2">
                                Maximum group size: 100 members, including you.
                            </p>

                            <div className="max-h-52 overflow-y-auto space-y-2">
                                {users.map((user) => (
                                    <label
                                        key={user._id}
                                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-base-200 cursor-pointer"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={selectedParticipants.includes(user._id)}
                                            onChange={() =>
                                                toggleParticipant(user._id)
                                            }
                                            disabled={
                                                isCreating ||
                                                (
                                                    selectedParticipants.length >= MAX_GROUP_PARTICIPANTS &&
                                                    !selectedParticipants.includes(user._id)
                                                )
                                            }
                                            className="checkbox checkbox-primary checkbox-sm"
                                        />

                                        <img
                                            src={user.profilePic || "/avatar.png"}
                                            alt={user.fullName}
                                            className="size-9 rounded-full object-cover"
                                        />

                                        <span className="text-sm font-medium">
                                            {user.fullName}
                                        </span>
                                    </label>
                                ))}

                                {users.length === 0 && (
                                    <p className="text-sm text-base-content/60 text-center py-4">
                                        No other users available.
                                    </p>
                                )}
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={
                                isCreating ||
                                !groupName.trim() ||
                                selectedParticipants.length === 0
                            }
                            className="btn btn-primary w-full"
                        >
                            {isCreating ? "Creating group..." : "Create group"}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default NoChatSelected;