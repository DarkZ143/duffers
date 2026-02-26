/* eslint-disable jsx-a11y/alt-text */
"use client";

import { motion } from "framer-motion";
import {
    MessageCircle,
    Image,
    Smile,
    MapPin,
    Shield,
    Zap,
    Check,
    Lock,
} from "lucide-react";


function MessagingPreview() {
    return (
        <div className="flex flex-col h-full w-full max-w-70 mx-auto space-y-3 p-4">
            {/* Received Message */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="self-start bg-white/10 p-3 rounded-2xl rounded-tl-none text-xs border border-white/5"
            >
                Hey! Is the server live? ⚡️
            </motion.div>

            {/* Typing Indicator */}
            <motion.div
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="self-end flex gap-1 p-2 bg-sky-500/20 rounded-full"
            >
                <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce [animation-delay:0.4s]" />
            </motion.div>

            {/* Sent Message */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.5 }}
                className="self-end bg-sky-500 p-3 rounded-2xl rounded-tr-none text-xs font-medium"
            >
                Deployment successful. 🚀
                <div className="flex justify-end mt-1">
                    <Check size={12} className="text-white/70" />
                    <Check size={12} className="-ml-1 text-white" />
                </div>
            </motion.div>
        </div>
    );
}

const EmojiMarquee = ({ emojis, duration, reverse = false }: { emojis: string[], duration: number, reverse?: boolean }) => (
    <div className="flex w-full overflow-hidden opacity-20 group-hover:opacity-40 transition-opacity duration-500">
        <motion.div
            initial={{ x: reverse ? "-100%" : "0%" }}
            animate={{ x: reverse ? "0%" : "-100%" }}
            transition={{ duration, repeat: Infinity, ease: "linear" }}
            className="flex whitespace-nowrap gap-4 py-2"
        >
            {[...emojis, ...emojis].map((emoji, i) => (
                <div key={i} className="text-2xl grayscale hover:grayscale-0 transition-all cursor-default">
                    {emoji}
                </div>
            ))}
        </motion.div>
    </div>
);

function ExpressionPreview() {
    const row1 = ["😀", "😂", "🥰", "😎", "🤔", "🌈", "🔥", "✨", "🚀", "💎"];
    const row2 = ["🐱", "🐶", "🦊", "🐼", "🦄", "🍕", "🍔", "🍦", "🎸", "👾"];
    const row3 = ["❤️", "🎉", "👏", "🙌", "🎈", "🎯", "⚡️", "🌙", "🧿", "🍀"];

    return (
        /* Added min-h-[350px] to ensure the "filled" effect has enough vertical space */
        <div className="relative h-full w-full min-h-87.5 flex flex-col justify-center overflow-hidden bg-black/20 rounded-2xl border border-white/5 shadow-inner">

            {/* BACKGROUND: The Emoji Wall - Adjusted to fill the larger container */}
            <div className="absolute inset-0 flex flex-col justify-center space-y-4 pointer-events-none py-4">
                <EmojiMarquee emojis={row1} duration={25} />
                <EmojiMarquee emojis={row2} duration={35} reverse={true} />
                <EmojiMarquee emojis={row3} duration={20} />
                <EmojiMarquee emojis={row1} duration={30} reverse={true} />
                <EmojiMarquee emojis={row2} duration={22} />
                <EmojiMarquee emojis={row3} duration={28} reverse={true} />
            </div>

            {/* FOREGROUND: The Interactive Interaction */}
            <div className="relative z-20 p-8 flex flex-col space-y-6">

                {/* Main Message Bubble */}
                <div className="relative self-start max-w-[85%]">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white/10 backdrop-blur-xl p-4 rounded-3xl rounded-tl-none border border-white/20 text-sm shadow-2xl"
                    >
                        Check out these new stickers! 🎨

                        {/* Reaction Picker */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: [0, 1, 1, 0], y: [10, -5, -5, 10] }}
                            transition={{ duration: 5, repeat: Infinity, times: [0, 0.1, 0.9, 1] }}
                            className="absolute -top-12 left-0 flex gap-2 bg-gray-900/95 border border-white/20 p-2 rounded-full shadow-xl"
                        >
                            {["❤️", "🔥", "🙌", "✨", "🚀"].map((emoji, i) => (
                                <span key={i} className="text-sm">{emoji}</span>
                            ))}
                        </motion.div>

                        {/* Reaction Badge */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: [0, 1.1, 1] }}
                            transition={{ delay: 1.5, repeat: Infinity, repeatDelay: 3.5 }}
                            className="absolute -bottom-3 -right-2 bg-sky-500 border border-white/30 rounded-full px-2 py-1 text-[10px] flex items-center gap-1 font-bold shadow-lg"
                        >
                            <span>🔥</span>
                            <span>12</span>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Threaded Reply */}
                <div className="flex items-start gap-3 ml-6 border-l-2 border-sky-500/40 pl-4">
                    <div className="w-6 h-6 rounded-full bg-linear-to-tr from-purple-500 to-pink-500 shrink-0 ring-2 ring-white/10" />
                    <motion.div
                        initial={{ opacity: 0, x: 5 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 2.5, repeat: Infinity, repeatDelay: 2.5 }}
                        className="bg-white/5 backdrop-blur-md p-3 rounded-2xl text-[11px] text-gray-200 border border-white/10 shadow-lg"
                    >
                        <span className="text-purple-400 font-bold block mb-1 text-[9px] uppercase tracking-wider">Sticker Pack Alpha</span>
                        &quot;These look amazing! Can&apos;t wait to use them.&quot;
                    </motion.div>
                </div>
            </div>

            {/* Status Indicator */}
            <div className="absolute bottom-4 right-6 flex items-center gap-2 text-[10px] text-gray-400 font-mono tracking-tighter uppercase bg-black/40 px-2 py-1 rounded-md border border-white/5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Rendering Expressions...
            </div>
        </div>
    );
}

function EncryptionPreview() {
    return (
        <div className="relative flex flex-col items-center justify-center h-full w-full py-6">
            <div className="flex items-center gap-4 mb-8">
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0]
                    }}
                    transition={{ repeat: Infinity, duration: 4 }}
                    className="p-4 bg-sky-500/20 rounded-full border border-sky-500/50"
                >
                    <Shield className="text-sky-400" size={32} />
                </motion.div>
            </div>

            <div className="w-full space-y-4 font-mono text-[10px]">
                {/* Plaintext Input */}
                <div className="p-2 bg-white/5 border border-white/10 rounded-md">
                    <span className="text-gray-500 mr-2">INPUT:</span>
                    <motion.span
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                    >
                        &quot;Confidential Project Specs&quot;
                    </motion.span>
                </div>

                {/* Encrypted Output */}
                <div className="p-2 bg-black/50 border border-sky-500/30 rounded-md text-sky-400 overflow-hidden whitespace-nowrap">
                    <span className="text-gray-500 mr-2">AES_256:</span>
                    <motion.span
                        animate={{ x: [0, -20, 0] }}
                        transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                    >
                        0x7f3e...9a2b...cc11...4fb0...e821
                    </motion.span>
                </div>
            </div>

            <div className="mt-6 flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest">
                <Lock size={10} /> Secure Tunnel Active
            </div>
        </div>
    );
}

function MediaPreview() {
    return (
        <div className="flex flex-col items-center justify-center h-full w-full p-6">
            <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md"
            >
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-purple-500/20 rounded-lg">
                        <Image className="text-purple-400" size={20} />
                    </div>
                    <div className="flex-1">
                        <div className="text-[10px] text-gray-400 uppercase tracking-tight">Uploading</div>
                        <div className="text-xs font-medium text-white">product_demo_4k.mp4</div>
                    </div>
                    <div className="text-[10px] text-sky-400 font-mono">82%</div>
                </div>

                {/* Progress Bar Container */}
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            repeatDelay: 1,
                            ease: "easeInOut"
                        }}
                        className="h-full bg-linear-to-r from-sky-400 to-purple-500"
                    />
                </div>

                <div className="mt-4 flex justify-between items-center">
                    <span className="text-[9px] text-gray-500 italic">Preserving 4K Metadata...</span>
                    <motion.div
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                        <Check size={14} className="text-green-400" />
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}

function LocationPreview() {
    return (
        <div className="relative flex items-center justify-center h-full w-full">
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}
            />

            {/* Pulse Rings */}
            {[1, 2, 3].map((i) => (
                <motion.div
                    key={i}
                    initial={{ scale: 0.8, opacity: 0.5 }}
                    animate={{ scale: 2, opacity: 0 }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.8,
                        ease: "easeOut",
                    }}
                    className="absolute w-24 h-24 border border-sky-500/50 rounded-full"
                />
            ))}

            {/* Main Location Marker */}
            <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="relative z-10 flex flex-col items-center"
            >
                <div className="bg-sky-500 p-3 rounded-full shadow-[0_0_20px_rgba(56,189,248,0.5)]">
                    <MapPin size={24} className="text-white" />
                </div>
                <div className="mt-2 px-3 py-1 bg-black/80 border border-white/10 rounded-full text-[10px] whitespace-nowrap backdrop-blur-sm">
                    Live: <span className="text-sky-400 font-mono">14m 52s left</span>
                </div>
            </motion.div>
        </div>
    );
}

function SyncPreview() {
    return (
        <div className="flex flex-col items-center justify-center h-full w-full space-y-6">
            <div className="flex items-center gap-12 relative">
                {/* Device 1: Mobile */}
                <div className="w-12 h-20 border-2 border-white/20 rounded-lg bg-black/40 flex items-center justify-center relative">
                    <div className="w-1 h-1 bg-white/20 rounded-full absolute top-1" />
                    <motion.div
                        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 1, 0.3] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="w-6 h-1 bg-sky-400 rounded-full"
                    />
                </div>

                {/* Connection Path */}
                <div className="flex flex-col items-center">
                    <Zap className="text-yellow-400 mb-1" size={16} />
                    <div className="w-16 h-0.5 bg-white/5 overflow-hidden">
                        <motion.div
                            animate={{ x: [-64, 64] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                            className="w-1/2 h-full bg-linear-to-r from-transparent via-sky-400 to-transparent"
                        />
                    </div>
                </div>

                {/* Device 2: Tablet */}
                <div className="w-20 h-14 border-2 border-white/20 rounded-lg bg-black/40 flex items-center justify-center relative">
                    <motion.div
                        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 1, 0.3] }}
                        transition={{ repeat: Infinity, duration: 2, delay: 0.2 }}
                        className="w-10 h-1 bg-purple-400 rounded-full"
                    />
                </div>
            </div>

            <div className="text-[10px] text-gray-500 font-mono uppercase tracking-[0.2em]">
                Latency: <span className="text-green-400">12ms</span>
            </div>
        </div>
    );
}

const featureSections = [
    {
        title: "Real-Time Messaging",
        subtitle: "Instant. Reliable. Global.",
        icon: MessageCircle,
        points: [
            "WebSocket powered real-time architecture",
            "Typing indicators & delivery receipts",
            "Online / offline presence detection",
            "Read receipts with precision timestamps",
            "Group chat scalability support",
        ],
        description:
            "Duffers delivers lightning-fast messaging using persistent socket connections and optimized event streaming. Messages are delivered in milliseconds across devices with intelligent fallback handling for unstable networks.",
        renderPreview: () => <MessagingPreview />,
    },
    {
        title: "Media & File Transfer",
        subtitle: "Share Anything Seamlessly",
        icon: Image,
        points: [
            "HD photo compression engine",
            "Multi-format video support (MP4, MOV, MKV)",
            "Audio & voice notes with waveform preview",
            "Document support (PDF, DOCX, ZIP)",
            "60MB secure upload limit",
        ],
        description:
            "Send photos, videos, music, documents and project files effortlessly. Duffers intelligently compresses media while preserving quality, ensuring fast transfers without compromising clarity.",
        renderPreview: () => <MediaPreview />,
    },
    {
        title: "Interactive Expressions",
        subtitle: "Communicate Beyond Words",
        icon: Smile,
        points: [
            "Built-in emoji system",
            "GIF & animated sticker support",
            "Message reactions",
            "Reply & thread system",
            "Rich media previews",
        ],
        description:
            "Express emotions with built-in emoji packs, GIF integrations and animated reactions. Duffers enhances digital conversations with immersive interaction layers.",
        renderPreview: () => <ExpressionPreview />,
    },
    {
        title: "Live Location Sharing",
        subtitle: "Real-Time GPS Integration",
        icon: MapPin,
        points: [
            "Time-limited location sharing",
            "Secure encrypted coordinates",
            "Interactive map preview",
            "One-tap navigation access",
            "Privacy-first design",
        ],
        description:
            "Share your live location securely with trusted contacts. Duffers encrypts GPS coordinates and allows users to control duration and access permissions.",
        renderPreview: () => <LocationPreview />,
    },
    {
        title: "End-to-End Encryption",
        subtitle: "Security Without Compromise",
        icon: Shield,
        points: [
            "AES-256 encryption",
            "Secure session key exchange",
            "Zero server message storage",
            "Protected file transfers",
            "Advanced authentication layers",
        ],
        description:
            "Every message and file sent via Duffers is encrypted end-to-end. Only you and your recipient can access the content — not even our servers can decrypt it.",
        renderPreview: () => <EncryptionPreview />,
    },
    {
        title: "Performance & Cloud Sync",
        subtitle: "Fast Across All Devices",
        icon: Zap,
        points: [
            "Optimized database queries",
            "Cloud message backup",
            "Multi-device sync",
            "Instant cross-platform access",
            "Scalable backend infrastructure",
        ],
        description:
            "Duffers is engineered for performance. With distributed cloud syncing and optimized backend architecture, your chats stay synchronized across all devices instantly.",
        renderPreview: () => <SyncPreview />,
    },
];

export default function FeaturesPage() {
    return (
        <main className="min-h-screen bg-black text-white px-6 md:px-16 py-32">

            {/* HERO SECTION */}
            <section className="max-w-5xl mx-auto text-center mb-24">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-6xl font-bold
          bg-linear-to-r from-sky-400 to-purple-500
          bg-clip-text text-transparent">
                    Advanced Communication Redefined
                </motion.h1>

                <p className="text-gray-400 mt-8 text-lg leading-relaxed">
                    Duffers is not just a messaging app — it’s a full-scale
                    communication ecosystem built for speed, security and
                    immersive digital interaction.
                </p>
            </section>

            {/* FEATURE SECTIONS */}
            <div className="space-y-32 max-w-7xl mx-auto">

                {featureSections.map((section, index) => {
                    const Icon = section.icon;
                    const isEven = index % 2 === 0;

                    return (
                        <motion.section
                            key={section.title}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className={`grid md:grid-cols-2 gap-12 items-center ${isEven ? "" : "md:flex-row-reverse"
                                }`}
                        >

                            {/* TEXT SIDE */}
                            <div>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-14 h-14 flex items-center justify-center
                  rounded-xl bg-linear-to-r from-sky-400 to-purple-500">
                                        <Icon />
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-bold">
                                            {section.title}
                                        </h2>
                                        <p className="text-sky-400 text-sm">
                                            {section.subtitle}
                                        </p>
                                    </div>
                                </div>

                                <p className="text-gray-400 leading-relaxed mb-6">
                                    {section.description}
                                </p>

                                <ul className="space-y-3">
                                    {section.points.map((point) => (
                                        <li key={point} className="flex items-start gap-3 text-gray-300">
                                            <Check className="text-sky-400 mt-1" size={16} />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* VISUAL SIDE */}
                            <div className="relative p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl min-h-75 flex items-center justify-center">
                                <div className="absolute inset-0 bg-linear-to-r from-sky-500/10 to-purple-500/10 rounded-3xl" />

                                <div className="relative w-full">
                                    {/* If a renderPreview function exists, use it; otherwise show placeholder */}
                                    {section.renderPreview ? (
                                        section.renderPreview()
                                    ) : (
                                        <div className="text-center text-gray-500">
                                            <p className="text-xs uppercase tracking-widest mb-4">Interactive Preview</p>
                                            <div className="h-40 bg-black/40 rounded-2xl border border-white/10 flex items-center justify-center">
                                                {section.title} Preview
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                        </motion.section>
                    );
                })}

            </div>


            {/* CTA SECTION */}
            <section className="max-w-5xl mx-auto text-center mt-32">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Built For The Future Of Communication
                </h2>

                <p className="text-gray-400 mb-10">
                    Experience real-time messaging, secure file sharing and immersive
                    interaction — all powered by Duffers.
                </p>

                <button className="px-8 py-4 rounded-2xl
        bg-linear-to-r from-sky-400 to-purple-500
        font-semibold hover:scale-105 transition">
                    Start Chatting
                </button>
            </section>

        </main>
    );
}