
import {
    MessageCircle,
    Sparkles,
    Heart,
    Send,
    CheckCheck,
} from "lucide-react";

const AuthImagePattern = ({ title, subtitle }) => {
    const tiles = [
        "bg-primary/20",
        "bg-secondary/15",
        "bg-primary/10",
        "bg-secondary/20",
        "bg-primary/25",
        "bg-secondary/10",
        "bg-primary/10",
        "bg-secondary/25",
        "bg-primary/15",
    ];

    return (
        <div className="relative flex w-full items-center justify-center overflow-visible">

            {/* BACKGROUND DECORATION */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-20 -top-20 size-64 rounded-full bg-primary/10 blur-3xl" />
                <div className="absolute -bottom-20 -right-20 size-64 rounded-full bg-secondary/10 blur-3xl" />
                <div className="absolute left-1/2 top-1/2 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-base-content/[0.04]" />
            </div>

            <div className="relative z-10 mx-auto w-full max-w-lg px-3 py-3">

                {/* TILE PATTERN */}
                <div className="relative mx-auto mb-5 w-full max-w-[230px] xl:mb-6 xl:max-w-[260px]">

                    <div className="absolute -inset-5 rounded-[30px] bg-primary/[0.06] blur-2xl" />

                    <div className="relative grid grid-cols-3 gap-2.5">
                        {tiles.map((color, index) => (
                            <div
                                key={index}
                                style={{
                                    animationDelay: `${index * 100}ms`,
                                }}
                                className={`group relative aspect-square overflow-hidden rounded-[17px] border border-base-content/[0.04] ${color} shadow-sm transition-all duration-500 hover:-translate-y-1 hover:scale-[1.04] hover:shadow-lg`}
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />

                                {index === 4 && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <MessageCircle
                                            size={32}
                                            strokeWidth={1.5}
                                            className="text-primary drop-shadow-sm"
                                        />
                                    </div>
                                )}

                                {index === 0 && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Heart size={21} className="text-primary/70" />
                                    </div>
                                )}

                                {index === 8 && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Sparkles size={22} className="text-secondary" />
                                    </div>
                                )}

                                {(index === 2 || index === 6) && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="size-3 rounded-full bg-base-content/20" />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* FLOATING MESSAGE */}
                    <div className="absolute -right-8 top-5 hidden w-40 animate-[float_5s_ease-in-out_infinite] rounded-xl border border-base-300/50 bg-base-100/95 p-2.5 shadow-xl backdrop-blur-xl xl:block">
                        <div className="flex items-center gap-2">
                            <div className="flex size-6 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <MessageCircle size={12} />
                            </div>

                            <span className="text-[9px] font-bold">
                                New message
                            </span>

                            <span className="ml-auto size-1.5 rounded-full bg-green-500" />
                        </div>

                        <div className="mt-2 rounded-lg rounded-tl-sm bg-base-200 px-2.5 py-1.5">
                            <p className="text-[9px] text-base-content/65">
                                Hey! Great to hear from you.
                            </p>
                        </div>
                    </div>

                    {/* FLOATING SENT MESSAGE */}
                    <div className="absolute -bottom-5 -left-8 hidden w-40 animate-[float_6s_ease-in-out_infinite] rounded-xl border border-base-300/50 bg-base-100/95 p-2.5 shadow-xl backdrop-blur-xl xl:block">
                        <div className="flex items-center justify-between">
                            <span className="text-[9px] font-semibold text-base-content/60">
                                Your reply
                            </span>

                            <CheckCheck size={13} className="text-primary" />
                        </div>

                        <div className="mt-2 rounded-lg rounded-br-sm bg-primary px-2.5 py-1.5 text-primary-content">
                            <p className="text-[9px]">
                                That's wonderful!
                            </p>
                        </div>
                    </div>
                </div>

                {/* TEXT CONTENT */}
                <div className="mx-auto max-w-md text-center">

                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5">
                        <Sparkles size={12} className="text-primary" />

                        <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-primary">
                            Connect. Share. Belong.
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold leading-tight tracking-tight text-base-content xl:text-3xl">
                        {title}
                    </h2>

                    <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-base-content/55">
                        {subtitle}
                    </p>

                    {/* ICONS */}
                    <div className="mt-4 flex items-center justify-center gap-2">
                        <div className="flex size-9 items-center justify-center rounded-xl border border-base-300/50 bg-base-100 text-primary shadow-sm">
                            <MessageCircle size={16} />
                        </div>

                        <div className="flex size-9 items-center justify-center rounded-xl border border-base-300/50 bg-base-100 text-secondary shadow-sm">
                            <Heart size={16} />
                        </div>

                        <div className="flex size-9 items-center justify-center rounded-xl border border-base-300/50 bg-base-100 text-primary shadow-sm">
                            <Send size={15} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthImagePattern;