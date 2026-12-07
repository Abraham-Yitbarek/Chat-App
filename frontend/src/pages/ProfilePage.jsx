
import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore.js";
import { Camera, User, Mail, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const ProfilePage = () => {
    const {
        authUser,
        isUpdatingProfile,
        updateProfile,
    } = useAuthStore();

    const [selectedImg, setSelectedImg] = useState(null);

    const handleImageUpload = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        // Validate image type.
        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image.");
            event.target.value = "";
            return;
        }

        // Validate image size.
        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must be less than 5MB.");
            event.target.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = async () => {
            if (typeof reader.result !== "string") {
                toast.error("Failed to read the selected image.");
                return;
            }

            const result = await updateProfile({
                profilePic: reader.result,
            });

            if (result) {
                setSelectedImg(result.profilePic || reader.result);
            }
        };

        reader.onerror = () => {
            toast.error("Failed to read the selected image.");
        };

        reader.readAsDataURL(file);

        event.target.value = "";
    };

    const formattedDate = authUser?.createdAt
        ? new Date(authUser.createdAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        })
        : "Unavailable";

    if (!authUser) return null;

    return (
        <div className="min-h-screen pt-20 pb-8">
            <div className="max-w-2xl mx-auto p-4">
                <div className="bg-base-300 rounded-xl p-6 space-y-8">
                    {/* Page heading */}
                    <div className="text-center">
                        <h1 className="text-2xl font-semibold">
                            Profile
                        </h1>

                        <p className="mt-2 text-base-content/70">
                            Your profile information
                        </p>
                    </div>

                    {/* Avatar upload */}
                    <div className="flex flex-col items-center gap-4">
                        <div className="relative">
                            <img
                                src={
                                    selectedImg ||
                                    authUser.profilePic ||
                                    "/avatar.png"
                                }
                                alt="Profile"
                                className="size-32 rounded-full object-cover border-4 border-base-content/20"
                            />

                            <label
                                htmlFor="avatar-upload"
                                className={`
                                    absolute bottom-0 right-0
                                    bg-base-content hover:scale-105
                                    p-2 rounded-full cursor-pointer
                                    transition-all duration-200
                                    ${
                                        isUpdatingProfile
                                            ? "animate-pulse pointer-events-none opacity-60"
                                            : ""
                                    }
                                `}
                            >
                                {isUpdatingProfile ? (
                                    <Loader2 className="size-5 text-base-200 animate-spin" />
                                ) : (
                                    <Camera className="size-5 text-base-200" />
                                )}

                                <input
                                    type="file"
                                    id="avatar-upload"
                                    className="hidden"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    disabled={isUpdatingProfile}
                                />
                            </label>
                        </div>

                        <p className="text-sm text-base-content/60 text-center">
                            {isUpdatingProfile
                                ? "Uploading profile picture..."
                                : "Click the camera icon to change your profile picture."}
                        </p>

                        <p className="text-xs text-base-content/50">
                            Maximum image size: 5MB
                        </p>
                    </div>

                    {/* Profile information */}
                    <div className="space-y-6">
                        <div className="space-y-1.5">
                            <div className="flex items-center gap-2 text-sm text-base-content/60">
                                <User size={20} />
                                <span>Full Name</span>
                            </div>

                            <p className="px-4 py-2.5 bg-base-200 rounded-lg border border-base-300">
                                {authUser.fullName}
                            </p>
                        </div>

                        <div className="space-y-1.5">
                            <div className="flex items-center gap-2 text-sm text-base-content/60">
                                <Mail size={20} />
                                <span>Email</span>
                            </div>

                            <p className="px-4 py-2.5 bg-base-200 rounded-lg border border-base-300 break-all">
                                {authUser.email}
                            </p>
                        </div>
                    </div>

                    {/* Account information */}
                    <div className="mt-6 bg-base-200 rounded-xl p-6">
                        <h2 className="text-lg font-medium mb-4">
                            Account Information
                        </h2>

                        <div className="space-y-3 text-sm">
                            <div className="flex flex-wrap items-center justify-between gap-2 py-2">
                                <span className="text-base-content/70">
                                    Member Since
                                </span>

                                <span className="font-medium">
                                    {formattedDate}
                                </span>
                            </div>

                            <div className="flex items-center justify-between py-2">
                                <span className="text-base-content/70">
                                    Account Status
                                </span>

                                <span className="text-green-500 font-medium">
                                    Active
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;