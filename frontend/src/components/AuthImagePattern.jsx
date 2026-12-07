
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
        <div className="relative hidden min-h-full overflow-hidden bg-base-200 lg:flex lg:flex-1 lg:items-center lg:justify-center">
            {/* Background decoration */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-32 -top-32 size-96 rounded-full bg-primary/10 blur-3xl" />
                <div className="absolute -bottom-40 -right-32 size-[28rem] rounded-full bg-secondary/10 blur-3xl" />
                <div className="absolute left-1/2 top-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-base-content/[0.04]" />
                <div className="absolute left-1/2 top-1/2 size-[23rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-base-content/[0.05]" />
            </div>

            <div className="relative z-10 mx-auto w-full max-w-lg px-10 py-12">
                {/* Decorative tile pattern */}
                <div className="relative mx-auto mb-12 max-w-[310px]">
                    <div className="absolute -inset-8 rounded-[40px] bg-primary/[0.06] blur-2xl" />

                    <div className="relative grid grid-cols-3 gap-3">
                        {tiles.map((color, index) => (
                            <div
                                key={index}
                                style={{
                                    animationDelay: `${index * 100}ms`,
                                }}
                                className={`group relative aspect-square overflow-hidden rounded-[22px] border border-base-content/[0.04] ${color} shadow-sm transition-all duration-500 hover:-translate-y-1 hover:scale-[1.04] hover:shadow-lg`}
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />

                                {index === 4 && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <MessageCircle
                                            size={38}
                                            strokeWidth={1.5}
                                            className="text-primary drop-shadow-sm"
                                        />
                                    </div>
                                )}

                                {index === 0 && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Heart
                                            size={24}
                                            className="text-primary/70"
                                        />
                                    </div>
                                )}

                                {index === 8 && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Sparkles
                                            size={25}
                                            className="text-secondary"
                                        />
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

                    {/* Floating message preview */}
                    <div className="absolute -right-12 top-8 hidden w-48 animate-[float_5s_ease-in-out_infinite] rounded-2xl border border-base-300/50 bg-base-100/95 p-3 shadow-xl backdrop-blur-xl xl:block">
                        <div className="flex items-center gap-2">
                            <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <MessageCircle size={14} />
                            </div>
                            <span className="text-[10px] font-bold">
                                New message
                            </span>
                            <span className="ml-auto size-1.5 rounded-full bg-green-500" />
                        </div>
                        <div className="mt-3 rounded-xl rounded-tl-sm bg-base-200 px-3 py-2">
                            <p className="text-[10px] text-base-content/65">
                                Hey! Great to hear from you.
                            </p>
                        </div>
                    </div>

                    {/* Floating sent message */}
                    <div className="absolute -bottom-7 -left-12 hidden w-48 animate-[float_6s_ease-in-out_infinite] rounded-2xl border border-base-300/50 bg-base-100/95 p-3 shadow-xl backdrop-blur-xl xl:block">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-semibold text-base-content/60">
                                Your reply
                            </span>
                            <CheckCheck size={14} className="text-primary" />
                        </div>
                        <div className="mt-2 rounded-xl rounded-br-sm bg-primary px-3 py-2 text-primary-content">
                            <p className="text-[10px]">
                                That's wonderful!
                            </p>
                        </div>
                    </div>
                </div>

                {/* Text content */}
                <div className="mx-auto max-w-md text-center">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-2">
                        <Sparkles size={13} className="text-primary" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                            Connect. Share. Belong.
                        </span>
                    </div>

                    <h2 className="text-3xl font-bold leading-tight tracking-tight text-base-content xl:text-4xl">
                        {title}
                    </h2>

                    <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-base-content/55">
                        {subtitle}
                    </p>

                    <div className="mt-8 flex items-center justify-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl border border-base-300/50 bg-base-100 text-primary shadow-sm">
                            <MessageCircle size={18} />
                        </div>
                        <div className="flex size-10 items-center justify-center rounded-xl border border-base-300/50 bg-base-100 text-secondary shadow-sm">
                            <Heart size={18} />
                        </div>
                        <div className="flex size-10 items-center justify-center rounded-xl border border-base-300/50 bg-base-100 text-primary shadow-sm">
                            <Send size={17} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthImagePattern;