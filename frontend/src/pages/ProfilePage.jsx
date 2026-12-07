
import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore.js";
import ThreeBackground from "../components/ThreeBackground.jsx";

import {
    Camera,
    User,
    Mail,
    Loader2,
    ShieldCheck,
    CalendarDays,
    Sparkles,
    CheckCircle2,
    ImagePlus,
    ArrowUpRight,
    Fingerprint,
    Orbit,
    Stars,
} from "lucide-react";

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

        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image.");
            event.target.value = "";
            return;
        }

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

    const profileImage =
        selectedImg || authUser.profilePic || "/avatar.png";

    return (
        <main className="relative isolate min-h-screen overflow-hidden bg-base-200/60 px-4 pb-12 pt-24 sm:px-6 lg:px-8">

            {/* THREE.JS BACKGROUND */}
            <div className="pointer-events-none fixed inset-0 z-0 opacity-70">
                <ThreeBackground />
            </div>

            {/* Atmospheric gradients */}
            <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
                <div className="absolute -left-40 top-20 size-[420px] rounded-full bg-primary/[0.07] blur-[110px]" />
                <div className="absolute -right-40 top-1/3 size-[450px] rounded-full bg-secondary/[0.06] blur-[120px]" />
                <div className="absolute -bottom-40 left-1/3 size-[400px] rounded-full bg-primary/[0.05] blur-[110px]" />
            </div>

            {/* Animated orbital decorations */}
            <div className="pointer-events-none fixed right-[7%] top-32 z-0 hidden size-56 animate-[spin_35s_linear_infinite] rounded-full border border-primary/10 lg:block">
                <div className="absolute -top-2 left-1/2 size-4 rounded-full border border-primary/40 bg-base-100 shadow-[0_0_20px_rgba(100,120,180,0.25)]" />
            </div>

            <div className="pointer-events-none fixed bottom-20 left-[5%] z-0 hidden size-40 animate-[spin_45s_linear_infinite_reverse] rounded-full border border-secondary/10 lg:block">
                <div className="absolute right-2 top-1/2 size-3 rounded-full bg-secondary/30 blur-[2px]" />
            </div>

            <div className="relative z-10 mx-auto w-full max-w-5xl space-y-8">

                {/* HEADER */}
                <header className="animate-[fadeIn_0.7s_ease-out]">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-base-100/60 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-primary shadow-sm backdrop-blur-xl">
                        <Sparkles size={14} />
                        Your personal universe
                    </div>

                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
                                My Profile
                                <span className="ml-2 text-primary">.</span>
                            </h1>

                            <p className="mt-3 max-w-lg text-sm leading-6 text-base-content/55 sm:text-base">
                                Your identity, your conversations, and
                                everything that makes your Chatty experience yours.
                            </p>
                        </div>

                        <div className="hidden items-center gap-2 rounded-2xl border border-base-300/60 bg-base-100/50 px-4 py-3 text-xs font-semibold text-base-content/50 shadow-sm backdrop-blur-xl sm:flex">
                            <Orbit size={17} className="text-primary" />
                            PERSONAL SPACE
                        </div>
                    </div>
                </header>

                {/* PROFILE HERO */}
                <section className="group relative overflow-hidden rounded-[2rem] border border-base-300/60 bg-base-100/65 shadow-xl shadow-base-content/[0.04] backdrop-blur-2xl transition-all duration-500 hover:border-primary/25">

                    {/* Banner */}
                    <div className="relative h-44 overflow-hidden bg-gradient-to-br from-primary/15 via-base-200 to-secondary/15 sm:h-56">

                        <div className="absolute inset-0 bg-gradient-to-r from-primary/[0.08] via-transparent to-secondary/[0.08]" />

                        {/* Geometric rings */}
                        <div className="absolute -right-12 -top-36 size-96 animate-[spin_60s_linear_infinite] rounded-full border border-primary/15" />

                        <div className="absolute -right-2 -top-28 size-72 animate-[spin_45s_linear_infinite_reverse] rounded-full border border-secondary/20" />

                        <div className="absolute right-20 top-8 size-36 rounded-full border border-primary/15 bg-primary/[0.03] blur-[1px]" />

                        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

                        {/* Decorative floating elements */}
                        <div className="absolute left-[15%] top-12 size-3 animate-bounce rounded-full bg-primary/30" />

                        <div className="absolute left-[40%] top-20 size-2 animate-pulse rounded-full bg-secondary/50" />

                        <div className="absolute right-[35%] top-10 size-2 rounded-full bg-primary/40 shadow-[0_0_18px_rgba(100,120,180,0.5)]" />

                        <div className="absolute bottom-6 left-6 flex items-center gap-2 text-primary/70 sm:left-9">
                            <Stars size={17} />
                            <span className="text-[10px] font-bold uppercase tracking-[0.22em] sm:text-xs">
                                Profile identity
                            </span>
                        </div>

                        <div className="absolute right-6 top-6 flex size-10 items-center justify-center rounded-xl border border-base-content/10 bg-base-100/40 text-primary/60 backdrop-blur-xl">
                            <Fingerprint size={20} />
                        </div>
                    </div>

                    {/* Profile content */}
                    <div className="relative px-5 pb-8 sm:px-9">

                        {/* Avatar and status */}
                        <div className="-mt-16 flex flex-wrap items-end justify-between gap-5 sm:-mt-20">

                            <div className="relative">
                                <div className="absolute -inset-2 animate-pulse rounded-[2rem] bg-primary/10 blur-xl" />

                                <div className="relative rounded-[2rem] border-4 border-base-100 bg-base-100 p-1 shadow-2xl">
                                    <img
                                        src={profileImage}
                                        alt="Profile"
                                        className="size-28 rounded-[1.5rem] bg-base-200 object-cover sm:size-36"
                                    />
                                </div>

                                <label
                                    htmlFor="avatar-upload"
                                    title="Change profile picture"
                                    className={`absolute -bottom-2 -right-2 flex size-12 cursor-pointer items-center justify-center rounded-2xl border-4 border-base-100 bg-primary text-primary-content shadow-lg transition-all duration-300 hover:scale-110 hover:rotate-6 ${
                                        isUpdatingProfile
                                            ? "pointer-events-none opacity-60"
                                            : ""
                                    }`}
                                >
                                    {isUpdatingProfile ? (
                                        <Loader2
                                            size={19}
                                            className="animate-spin"
                                        />
                                    ) : (
                                        <Camera size={19} />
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

                            <div className="mb-1">
                                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs font-bold text-emerald-600 shadow-sm dark:text-emerald-400">
                                    <span className="relative flex size-2">
                                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-50" />
                                        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                                    </span>
                                    ACCOUNT ACTIVE
                                    <CheckCircle2 size={14} />
                                </div>
                            </div>
                        </div>

                        {/* Name and email */}
                        <div className="mt-7">
                            <div className="flex flex-wrap items-center gap-3">
                                <h2 className="break-words text-2xl font-black tracking-tight sm:text-3xl">
                                    {authUser.fullName}
                                </h2>

                                <span className="rounded-lg border border-primary/15 bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                                    Member
                                </span>
                            </div>

                            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-base-content/50">
                                <Mail size={16} className="text-primary/70" />
                                <span className="break-all">
                                    {authUser.email}
                                </span>
                            </div>

                            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-base-content/45">
                                <ImagePlus size={15} className="text-primary" />

                                {isUpdatingProfile
                                    ? "Uploading your new profile picture..."
                                    : "Your profile picture represents you across Chatty."}
                            </div>

                            <p className="mt-2 text-[11px] text-base-content/35">
                                Image formats supported · Maximum file size 5MB
                            </p>
                        </div>

                        <div className="my-8 h-px bg-gradient-to-r from-transparent via-base-content/15 to-transparent" />

                        {/* PERSONAL DETAILS */}
                        <div>
                            <div className="mb-5 flex items-center gap-3">
                                <div className="flex size-10 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary">
                                    <User size={19} />
                                </div>

                                <div>
                                    <h3 className="font-bold">
                                        Personal information
                                    </h3>

                                    <p className="text-xs text-base-content/45">
                                        Your registered identity
                                    </p>
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">

                                {/* Name card */}
                                <div className="group/info relative overflow-hidden rounded-2xl border border-base-300/70 bg-base-200/35 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
                                    <div className="absolute -right-8 -top-8 size-24 rounded-full bg-primary/[0.05] transition-transform duration-500 group-hover/info:scale-150" />

                                    <div className="relative">
                                        <div className="mb-4 flex items-center justify-between">
                                            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-base-content/40">
                                                Full name
                                            </span>

                                            <User
                                                size={17}
                                                className="text-primary/60"
                                            />
                                        </div>

                                        <p className="break-words text-base font-bold">
                                            {authUser.fullName}
                                        </p>
                                    </div>
                                </div>

                                {/* Email card */}
                                <div className="group/info relative overflow-hidden rounded-2xl border border-base-300/70 bg-base-200/35 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
                                    <div className="absolute -right-8 -top-8 size-24 rounded-full bg-secondary/[0.06] transition-transform duration-500 group-hover/info:scale-150" />

                                    <div className="relative">
                                        <div className="mb-4 flex items-center justify-between">
                                            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-base-content/40">
                                                Email address
                                            </span>

                                            <Mail
                                                size={17}
                                                className="text-primary/60"
                                            />
                                        </div>

                                        <p className="break-all text-base font-bold">
                                            {authUser.email}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ACCOUNT INFORMATION */}
                <section className="relative overflow-hidden rounded-[2rem] border border-base-300/60 bg-base-100/65 p-5 shadow-lg shadow-base-content/[0.03] backdrop-blur-2xl sm:p-8">

                    <div className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full border border-primary/10" />

                    <div className="pointer-events-none absolute -right-10 -top-14 size-44 rounded-full border border-secondary/10" />

                    <div className="relative">
                        <div className="mb-7 flex items-center gap-4">
                            <div className="flex size-12 items-center justify-center rounded-2xl border border-primary/15 bg-primary/10 text-primary shadow-sm">
                                <ShieldCheck size={22} />
                            </div>

                            <div>
                                <h3 className="text-lg font-bold">
                                    Account information
                                </h3>

                                <p className="mt-1 text-xs text-base-content/45">
                                    Your Chatty membership details
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">

                            {/* Member since */}
                            <div className="flex items-center gap-4 rounded-2xl border border-base-300/60 bg-base-200/30 p-4 transition-colors hover:border-primary/25">
                                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <CalendarDays size={20} />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-base-content/40">
                                        Member since
                                    </p>

                                    <p className="mt-1 text-sm font-bold">
                                        {formattedDate}
                                    </p>
                                </div>

                                <ArrowUpRight
                                    size={16}
                                    className="ml-auto shrink-0 text-base-content/25"
                                />
                            </div>

                            {/* Account status */}
                            <div className="flex items-center gap-4 rounded-2xl border border-base-300/60 bg-base-200/30 p-4 transition-colors hover:border-emerald-500/30">
                                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                    <ShieldCheck size={20} />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-base-content/40">
                                        Account status
                                    </p>

                                    <p className="mt-1 flex items-center gap-2 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                                        <span className="size-2 rounded-full bg-emerald-500" />
                                        Active
                                    </p>
                                </div>

                                <CheckCircle2
                                    size={17}
                                    className="ml-auto shrink-0 text-emerald-500/60"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* FOOTER */}
                <footer className="flex flex-col items-center justify-center gap-2 pb-4 pt-2 text-center">
                    <div className="flex items-center gap-2 text-primary/60">
                        <Sparkles size={15} />
                        <span className="text-[10px] font-bold uppercase tracking-[0.22em]">
                            Your space. Your identity.
                        </span>
                        <Sparkles size={15} />
                    </div>

                    <p className="text-xs text-base-content/35">
                        Made for meaningful connections with Chatty.
                    </p>
                </footer>
            </div>
        </main>
    );
};

export default ProfilePage;