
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
        <main className="min-h-screen container mx-auto px-4 pt-24 pb-10 max-w-5xl">
            <div className="space-y-8">

                {/* Page heading */}
                <section>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="size-11 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Palette className="size-6 text-primary" />
                        </div>

                        <h1 className="text-2xl font-bold">
                            Appearance Settings
                        </h1>
                    </div>

                    <p className="text-base-content/60">
                        Personalize Chatty with your favorite background
                        themes and message colors.
                    </p>
                </section>

                {/* Appearance mode */}
                <section className="space-y-4">
                    <div>
                        <h2 className="text-lg font-semibold">
                            Appearance mode
                        </h2>

                        <p className="text-sm text-base-content/60">
                            Switch between bright and dark versions of
                            your selected background.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 max-w-lg">
                        {[
                            {
                                value: "light",
                                label: "Light mode",
                                icon: Sun,
                            },
                            {
                                value: "dark",
                                label: "Dark mode",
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
                                    className={`relative rounded-xl border-2 p-3 text-left transition-all ${
                                        selected
                                            ? "border-primary bg-primary/5"
                                            : "border-base-300 hover:border-primary/50"
                                    }`}
                                >
                                    <div
                                        className="h-24 rounded-lg flex items-center justify-center mb-3 border"
                                        style={{
                                            backgroundColor: modeColors.base200,
                                            color: modeColors.content,
                                            borderColor: modeColors.base300,
                                        }}
                                    >
                                        <Icon size={32} />
                                    </div>

                                    <span className="font-medium text-sm">
                                        {option.label}
                                    </span>

                                    {selected && (
                                        <span className="absolute top-5 right-5 size-6 rounded-full bg-primary text-primary-content flex items-center justify-center">
                                            <Check size={14} />
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </section>

                <div className="border-t border-base-300" />

                {/* Message colors */}
                <section className="space-y-4">
                    <div>
                        <h2 className="text-lg font-semibold">
                            Message bubble color
                        </h2>

                        <p className="text-sm text-base-content/60">
                            Choose a separate color for your outgoing
                            messages and primary buttons.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-4">
                        {Object.entries(ACCENT_COLORS).map(([name, color]) => {
                            const selected = accentColor === name;

                            return (
                                <button
                                    key={name}
                                    type="button"
                                    onClick={() => setAccentColor(name)}
                                    aria-label={`${name} message color`}
                                    aria-pressed={selected}
                                    className={`size-12 rounded-full flex items-center justify-center transition-transform hover:scale-110 ${
                                        selected
                                            ? "ring-2 ring-offset-2 ring-primary"
                                            : ""
                                    }`}
                                    style={{ backgroundColor: color }}
                                >
                                    {selected && (
                                        <Check className="size-5 text-white" />
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    <p className="text-sm text-base-content/60 capitalize">
                        Selected message color: {accentColor}
                    </p>
                </section>

                <div className="border-t border-base-300" />

                {/* Background theme options */}
                <section className="space-y-4">
                    <div>
                        <h2 className="text-lg font-semibold">
                            Background color themes
                        </h2>

                        <p className="text-sm text-base-content/60">
                            Choose a color combination. Each theme has
                            its own bright and dark background.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        {Object.entries(BACKGROUND_STYLES).map(
                            ([name, style]) => {
                                const selected = backgroundStyle === name;

                                return (
                                    <button
                                        key={name}
                                        type="button"
                                        onClick={() => setBackgroundStyle(name)}
                                        aria-pressed={selected}
                                        className={`relative rounded-xl border-2 p-3 text-left transition-all hover:-translate-y-1 ${
                                            selected
                                                ? "border-primary bg-primary/5 shadow-md"
                                                : "border-base-300 hover:border-primary/50"
                                        }`}
                                    >
                                        {/* Bright and dark previews */}
                                        <div className="grid grid-cols-2 gap-2 mb-3">
                                            <div
                                                className="h-20 rounded-lg flex flex-col justify-end p-2 border"
                                                style={{
                                                    backgroundColor: style.light.base200,
                                                    color: style.light.content,
                                                    borderColor: style.light.base300,
                                                }}
                                            >
                                                <Sun size={17} />
                                                <span className="text-xs font-semibold mt-1">
                                                    Light
                                                </span>
                                            </div>

                                            <div
                                                className="h-20 rounded-lg flex flex-col justify-end p-2 border"
                                                style={{
                                                    backgroundColor: style.dark.base200,
                                                    color: style.dark.content,
                                                    borderColor: style.dark.base300,
                                                }}
                                            >
                                                <Moon size={17} />
                                                <span className="text-xs font-semibold mt-1">
                                                    Dark
                                                </span>
                                            </div>
                                        </div>

                                        <span className="font-semibold text-sm">
                                            {style.label}
                                        </span>

                                        <p className="text-xs text-base-content/60 mt-1">
                                            Bright and dark combination
                                        </p>

                                        {selected && (
                                            <span className="absolute top-2 right-2 size-6 rounded-full bg-primary text-primary-content flex items-center justify-center shadow">
                                                <Check size={14} />
                                            </span>
                                        )}
                                    </button>
                                );
                            }
                        )}
                    </div>

                    <p className="text-sm text-base-content/60">
                        Selected background:{" "}
                        <span className="font-semibold capitalize">
                            {backgroundStyle}
                        </span>
                    </p>
                </section>

                <div className="border-t border-base-300" />

                {/* Live preview */}
                <section className="space-y-4">
                    <div>
                        <h2 className="text-lg font-semibold flex items-center gap-2">
                            <MessageCircle className="size-5 text-primary" />
                            Live chat preview
                        </h2>

                        <p className="text-sm text-base-content/60">
                            Preview your selected background and message colors.
                        </p>
                    </div>

                    <div
                        className="rounded-2xl border overflow-hidden shadow-sm"
                        style={{
                            backgroundColor: currentBackground.base200,
                            color: currentBackground.content,
                            borderColor: currentBackground.base300,
                        }}
                    >
                        {/* Chat header */}
                        <div
                            className="p-4 flex items-center gap-3 border-b"
                            style={{
                                backgroundColor: currentBackground.base100,
                                borderColor: currentBackground.base300,
                            }}
                        >
                            <div
                                className="size-10 rounded-full flex items-center justify-center font-semibold text-white"
                                style={{ backgroundColor: accent }}
                            >
                                J
                            </div>

                            <div>
                                <p className="font-semibold text-sm">
                                    John Doe
                                </p>

                                <p className="text-xs opacity-70">
                                    Online
                                </p>
                            </div>

                            <Monitor className="ml-auto size-5 opacity-50" />
                        </div>

                        {/* Messages */}
                        <div className="p-5 space-y-4 min-h-52">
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
                                        className="max-w-[80%] rounded-2xl p-3 shadow-sm"
                                        style={{
                                            backgroundColor: message.isSent
                                                ? accent
                                                : currentBackground.base100,
                                            color: message.isSent
                                                ? "#ffffff"
                                                : currentBackground.content,
                                        }}
                                    >
                                        <p className="text-sm">
                                            {message.content}
                                        </p>

                                        <p className="text-[10px] mt-2 opacity-70 text-right">
                                            12:00 PM
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Message input */}
                        <div
                            className="p-4 border-t flex gap-2"
                            style={{
                                backgroundColor: currentBackground.base100,
                                borderColor: currentBackground.base300,
                            }}
                        >
                            <div
                                className="flex-1 rounded-full border px-4 py-2 text-sm opacity-70"
                                style={{
                                    borderColor: currentBackground.base300,
                                }}
                            >
                                Type a message...
                            </div>

                            <div
                                className="size-10 rounded-full flex items-center justify-center text-white"
                                style={{ backgroundColor: accent }}
                            >
                                <Send size={18} />
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default SettingsPage;