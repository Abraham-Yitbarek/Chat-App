
import {
    useThemeStore,
    ACCENT_COLORS,
    BACKGROUND_STYLES,
} from "../store/useThemeStore.js";

import {
    Send,
    Check,
    Sun,
    Moon,
    Palette,
    MessageCircle,
    Monitor,
    Sparkles,
    Paintbrush,
} from "lucide-react";

const PREVIEW_MESSAGES = [
    { id: 1, content: "Hey! How's it going?", isSent: false },
    { id: 2, content: "I'm good, thanks! How about you?", isSent: true },
];

const SettingsPage = () => {
    const {
        theme,
        setTheme,
        accentColor,
        setAccentColor,
        backgroundStyle,
        setBackgroundStyle,
    } = useThemeStore();

    const accent = ACCENT_COLORS[accentColor] || ACCENT_COLORS.blue;

    const backgrounds =
        BACKGROUND_STYLES[backgroundStyle] ||
        BACKGROUND_STYLES.classic;

    const currentBackground = backgrounds[theme];

    return (
        <main className="relative isolate h-full min-h-0 w-full overflow-x-hidden overflow-y-auto bg-base-200/40 px-4 pb-10 pt-6 sm:px-6 sm:pt-8 lg:px-8">

            {/* SUBTLE BACKGROUND DECORATION */}
            <div
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
                aria-hidden="true"
            >
                <div className="absolute -right-32 top-32 size-80 rounded-full bg-primary/[0.035] blur-3xl" />
                <div className="absolute -left-32 bottom-10 size-80 rounded-full bg-secondary/[0.035] blur-3xl" />
            </div>

            {/* MAIN CONTENT */}
            <div className="relative z-10 mx-auto w-full max-w-5xl space-y-8">

                {/* PAGE HEADING */}
                <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
                            <Sparkles size={15} />
                            Make it yours
                        </div>

                        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                            Appearance settings
                        </h1>

                        <p className="mt-2 max-w-xl text-sm leading-6 text-base-content/55 sm:text-base">
                            Customize your Chatty experience with colors,
                            backgrounds, and a look that feels right for you.
                        </p>
                    </div>

                    <div className="flex w-fit items-center gap-2 rounded-2xl border border-base-300/70 bg-base-100/70 px-4 py-3 shadow-sm">
                        <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Paintbrush size={18} />
                        </div>

                        <div>
                            <p className="text-xs font-bold">Your appearance</p>
                            <p className="text-[11px] capitalize text-base-content/45">
                                {theme} · {backgroundStyle}
                            </p>
                        </div>
                    </div>
                </section>

                {/* APPEARANCE MODE */}
                <section className="rounded-3xl border border-base-300/70 bg-base-100/75 p-5 shadow-sm backdrop-blur-xl sm:p-7">
                    <div className="mb-6">
                        <div className="flex items-center gap-3">
                            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <Monitor size={20} />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold">
                                    Appearance mode
                                </h2>
                                <p className="text-xs text-base-content/50 sm:text-sm">
                                    Choose between light and dark mode.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {[
                            {
                                value: "light",
                                label: "Light mode",
                                description: "A clean and comfortable appearance",
                                icon: Sun,
                            },
                            {
                                value: "dark",
                                label: "Dark mode",
                                description: "A softer look for low-light environments",
                                icon: Moon,
                            },
                        ].map((option) => {
                            const Icon = option.icon;
                            const selected = theme === option.value;
                            const modeColors = backgrounds[option.value];

                            return (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => setTheme(option.value)}
                                    aria-pressed={selected}
                                    className={`group relative rounded-2xl border-2 p-3 text-left transition-all duration-300 hover:-translate-y-1 ${
                                        selected
                                            ? "border-primary bg-primary/[0.045] shadow-lg shadow-primary/5"
                                            : "border-base-300/70 hover:border-primary/40"
                                    }`}
                                >
                                    <div
                                        className="relative mb-4 flex h-32 items-center justify-center overflow-hidden rounded-xl border"
                                        style={{
                                            backgroundColor: modeColors.base200,
                                            color: modeColors.content,
                                            borderColor: modeColors.base300,
                                        }}
                                    >
                                        <div
                                            className="absolute inset-x-4 top-4 h-5 rounded-lg opacity-70"
                                            style={{
                                                backgroundColor: modeColors.base100,
                                            }}
                                        />

                                        <div
                                            className="absolute bottom-4 left-4 h-10 w-20 rounded-xl opacity-80"
                                            style={{
                                                backgroundColor: modeColors.base100,
                                            }}
                                        />

                                        <div
                                            className="absolute bottom-4 right-4 h-7 w-24 rounded-xl"
                                            style={{
                                                backgroundColor: accent,
                                            }}
                                        />

                                        <div className="relative z-10 flex size-12 items-center justify-center rounded-2xl border border-current/10 bg-base-100/40 backdrop-blur-md">
                                            <Icon size={25} />
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between gap-2 px-1 pb-1">
                                        <div>
                                            <p className="text-sm font-bold">
                                                {option.label}
                                            </p>
                                            <p className="mt-1 text-xs text-base-content/45">
                                                {option.description}
                                            </p>
                                        </div>

                                        {selected && (
                                            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-content">
                                                <Check size={15} />
                                            </span>
                                        )}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* MESSAGE ACCENT COLORS */}
                <section className="rounded-3xl border border-base-300/70 bg-base-100/75 p-5 shadow-sm backdrop-blur-xl sm:p-7">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Palette size={20} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold">
                                Message bubble color
                            </h2>
                            <p className="text-xs text-base-content/50 sm:text-sm">
                                Choose the color of your outgoing messages and buttons.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-3 sm:gap-4">
                        {Object.entries(ACCENT_COLORS).map(([name, color]) => {
                            const selected = accentColor === name;

                            return (
                                <button
                                    key={name}
                                    type="button"
                                    onClick={() => setAccentColor(name)}
                                    aria-label={`${name} message color`}
                                    aria-pressed={selected}
                                    title={name}
                                    className={`group flex size-12 items-center justify-center rounded-2xl border-2 transition-all duration-200 hover:-translate-y-1 hover:scale-105 sm:size-14 ${
                                        selected
                                            ? "border-base-content/50 shadow-lg"
                                            : "border-transparent"
                                    }`}
                                    style={{
                                        backgroundColor: color,
                                    }}
                                >
                                    {selected && (
                                        <Check
                                            size={21}
                                            className="text-white drop-shadow"
                                            strokeWidth={3}
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                        <div
                            className="h-7 w-12 rounded-lg shadow-sm"
                            style={{ backgroundColor: accent }}
                        />

                        <p className="text-sm text-base-content/55">
                            Selected color:
                            <span className="ml-1 font-bold capitalize text-base-content">
                                {accentColor}
                            </span>
                        </p>
                    </div>
                </section>

                {/* BACKGROUND THEMES */}
                <section className="rounded-3xl border border-base-300/70 bg-base-100/75 p-5 shadow-sm backdrop-blur-xl sm:p-7">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Paintbrush size={20} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold">
                                Background themes
                            </h2>
                            <p className="text-xs text-base-content/50 sm:text-sm">
                                Select a color palette for your entire chat experience.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {Object.entries(BACKGROUND_STYLES).map(
                            ([name, style]) => {
                                const selected = backgroundStyle === name;

                                return (
                                    <button
                                        key={name}
                                        type="button"
                                        onClick={() => setBackgroundStyle(name)}
                                        aria-pressed={selected}
                                        className={`group relative overflow-hidden rounded-2xl border-2 p-3 text-left transition-all duration-300 hover:-translate-y-1 ${
                                            selected
                                                ? "border-primary bg-primary/[0.04] shadow-lg shadow-primary/5"
                                                : "border-base-300/70 hover:border-primary/40"
                                        }`}
                                    >
                                        <div className="grid grid-cols-2 gap-2">
                                            {["light", "dark"].map((mode) => {
                                                const colors = style[mode];

                                                return (
                                                    <div
                                                        key={mode}
                                                        className="relative flex h-24 flex-col justify-between overflow-hidden rounded-xl border p-3"
                                                        style={{
                                                            backgroundColor: colors.base200,
                                                            color: colors.content,
                                                            borderColor: colors.base300,
                                                        }}
                                                    >
                                                        <div
                                                            className="absolute -right-5 -top-5 size-16 rounded-full opacity-20"
                                                            style={{
                                                                backgroundColor: accent,
                                                            }}
                                                        />

                                                        <div className="relative flex items-center gap-1.5">
                                                            {mode === "light" ? (
                                                                <Sun size={15} />
                                                            ) : (
                                                                <Moon size={15} />
                                                            )}

                                                            <span className="text-[10px] font-semibold capitalize">
                                                                {mode}
                                                            </span>
                                                        </div>

                                                        <div className="relative flex items-end gap-1">
                                                            <div
                                                                className="h-5 w-10 rounded-md"
                                                                style={{
                                                                    backgroundColor: colors.base100,
                                                                }}
                                                            />
                                                            <div
                                                                className="ml-auto h-4 w-8 rounded-md"
                                                                style={{
                                                                    backgroundColor: accent,
                                                                }}
                                                            />
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        <div className="mt-4 flex items-center justify-between gap-2">
                                            <div>
                                                <p className="text-sm font-bold">
                                                    {style.label}
                                                </p>
                                                <p className="mt-1 text-xs text-base-content/45">
                                                    Light and dark palette
                                                </p>
                                            </div>

                                            {selected && (
                                                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-content">
                                                    <Check size={15} />
                                                </span>
                                            )}
                                        </div>
                                    </button>
                                );
                            }
                        )}
                    </div>

                    <p className="mt-5 text-xs text-base-content/45">
                        Current background:{" "}
                        <span className="font-bold capitalize text-base-content/70">
                            {backgroundStyle}
                        </span>
                    </p>
                </section>

                {/* LIVE PREVIEW */}
                <section className="overflow-hidden rounded-3xl border border-base-300/70 bg-base-100/75 shadow-sm backdrop-blur-xl">
                    <div className="border-b border-base-300/70 p-5 sm:p-7">
                        <div className="flex items-center gap-3">
                            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <MessageCircle size={20} />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold">
                                    Live chat preview
                                </h2>
                                <p className="text-xs text-base-content/50 sm:text-sm">
                                    See how your selected appearance looks in a conversation.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div
                        className="p-3 sm:p-6"
                        style={{
                            backgroundColor: currentBackground.base200,
                            color: currentBackground.content,
                        }}
                    >
                        <div
                            className="mx-auto max-w-2xl overflow-hidden rounded-2xl border shadow-lg"
                            style={{
                                borderColor: currentBackground.base300,
                                backgroundColor: currentBackground.base200,
                            }}
                        >
                            {/* PREVIEW HEADER */}
                            <div
                                className="flex items-center gap-3 border-b p-4"
                                style={{
                                    backgroundColor: currentBackground.base100,
                                    borderColor: currentBackground.base300,
                                }}
                            >
                                <div className="relative">
                                    <div
                                        className="flex size-10 items-center justify-center rounded-full text-sm font-bold text-white"
                                        style={{ backgroundColor: accent }}
                                    >
                                        J
                                    </div>

                                    <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-base-100 bg-emerald-500" />
                                </div>

                                <div>
                                    <p className="text-sm font-bold">
                                        John Doe
                                    </p>
                                    <p className="text-xs opacity-60">
                                        Online
                                    </p>
                                </div>

                                <span className="ml-auto rounded-full border border-current/10 px-3 py-1 text-[10px] font-semibold opacity-60">
                                    Preview
                                </span>
                            </div>

                            {/* PREVIEW MESSAGES */}
                            <div className="min-h-60 space-y-5 p-4 sm:p-6">
                                <p className="text-center text-[10px] font-semibold uppercase tracking-widest opacity-40">
                                    Today
                                </p>

                                {PREVIEW_MESSAGES.map((message) => (
                                    <div
                                        key={message.id}
                                        className={`flex ${
                                            message.isSent
                                                ? "justify-end"
                                                : "justify-start"
                                        }`}
                                    >
                                        <div
                                            className="max-w-[85%] rounded-2xl px-4 py-3 shadow-sm sm:max-w-[75%]"
                                            style={{
                                                backgroundColor: message.isSent
                                                    ? accent
                                                    : currentBackground.base100,
                                                color: message.isSent
                                                    ? "#ffffff"
                                                    : currentBackground.content,
                                                border: message.isSent
                                                    ? "none"
                                                    : `1px solid ${currentBackground.base300}`,
                                            }}
                                        >
                                            <p className="text-sm leading-6">
                                                {message.content}
                                            </p>

                                            <div className="mt-2 flex items-center justify-end gap-1.5">
                                                <span className="text-[10px] opacity-70">
                                                    12:00 PM
                                                </span>

                                                {message.isSent && (
                                                    <Check
                                                        size={12}
                                                        className="opacity-80"
                                                    />
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* PREVIEW COMPOSER */}
                            <div
                                className="flex items-center gap-3 border-t p-3 sm:p-4"
                                style={{
                                    backgroundColor: currentBackground.base100,
                                    borderColor: currentBackground.base300,
                                }}
                            >
                                <div
                                    className="min-w-0 flex-1 rounded-full border px-4 py-3 text-xs opacity-55 sm:text-sm"
                                    style={{
                                        borderColor: currentBackground.base300,
                                    }}
                                >
                                    Type a message...
                                </div>

                                <div
                                    className="flex size-10 shrink-0 items-center justify-center rounded-full text-white shadow-sm"
                                    style={{ backgroundColor: accent }}
                                >
                                    <Send size={17} />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FOOTER */}
                <div className="flex items-center justify-center gap-2 pb-2 text-center text-xs text-base-content/40">
                    <Sparkles size={14} />
                    Your Chatty experience, your way.
                </div>
            </div>
        </main>
    );
};

export default SettingsPage;