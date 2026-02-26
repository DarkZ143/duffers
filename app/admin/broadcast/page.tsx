"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface Subscriber {
    id: string;
    email: string;
}

export default function AdminBroadcastPage() {
    const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");

    // 🔥 Fetch Subscribers from Firebase API
    useEffect(() => {
        const fetchSubscribers = async () => {
            try {
                const res = await fetch("/api/admin/subscribers");
                const data = await res.json();

                // 🔥 SAFE CHECK
                if (Array.isArray(data)) {
                    setSubscribers(data);
                } else {
                    console.error("Invalid subscriber data:", data);
                    setSubscribers([]);
                }

            } catch (error) {
                console.error("Fetch error:", error);
                setSubscribers([]);
            }
        };

        fetchSubscribers();
    }, []);

    // 🚀 Broadcast Handler
    const handleBroadcast = async () => {
        if (!subject || !message) {
            setStatus("Subject & message required ❌");
            return;
        }

        setLoading(true);
        setStatus("");

        try {
            const res = await fetch("/api/admin/broadcast", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ subject, message }),
            });

            if (res.ok) {
                setStatus("Broadcast sent successfully 🚀");
                setSubject("");
                setMessage("");
            } else {
                setStatus("Broadcast failed ❌");
            }
        } catch {
            setStatus("Server error ❌");
        }

        setLoading(false);
    };

    return (
        <main className="min-h-screen bg-black text-white px-6 md:px-16 py-24">

            {/* PAGE HEADER */}
            <div className="max-w-6xl mx-auto mb-16">
                <h1 className="text-4xl font-bold
        bg-linear-to-r from-sky-400 to-purple-500
        bg-clip-text text-transparent">
                    Broadcast Admin Panel
                </h1>

                <p className="text-gray-400 mt-3">
                    Send announcements & updates to all subscribers.
                </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-10 max-w-6xl mx-auto">

                {/* ✉️ BROADCAST FORM */}
                <div className="relative lg:col-span-2">

                    {/* Gradient Border Wrapper */}
                    <div className="p-px rounded-3xl 
  bg-linear-to-r from-sky-500/40 via-purple-500/40 to-cyan-400/40">

                        <div className="bg-black/60 backdrop-blur-2xl
    border border-white/10 rounded-3xl p-10 shadow-2xl">

                            {/* 🔥 Header With Logo */}
                            <div className="flex items-center gap-4 mb-8">

                                <Image
                                    src="https://duffers.netlify.app/logo.png"
                                    alt="Duffers Logo"
                                    width={42}
                                    height={42}
                                    className="w-12 h-12 rounded-xl shadow-lg"
                                />

                                <div>
                                    <h2 className="text-2xl font-bold 
          bg-linear-to-r from-sky-400 to-purple-500 
          bg-clip-text text-transparent">
                                        Broadcast Campaign
                                    </h2>
                                    <p className="text-gray-400 text-sm">
                                        Send branded announcements to your subscribers.
                                    </p>
                                </div>

                            </div>

                            {/* SUBJECT FIELD */}
                            <div className="mb-6">
                                <label className="block text-sm text-gray-400 mb-2">
                                    Email Subject
                                </label>

                                <input
                                    placeholder="Enter campaign subject..."
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    className="w-full px-5 py-3 rounded-2xl
          bg-white/5 border border-white/10
          focus:outline-none focus:ring-2 focus:ring-sky-400/40
          focus:border-sky-400 transition-all duration-300
          text-white placeholder-gray-500"
                                />
                            </div>

                            {/* MESSAGE FIELD */}
                            <div className="mb-8">
                                <label className="block text-sm text-gray-400 mb-2">
                                    Message Content
                                </label>

                                <textarea
                                    placeholder="Write your announcement here..."
                                    rows={8}
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    className="w-full px-5 py-4 rounded-2xl
          bg-white/5 border border-white/10
          focus:outline-none focus:ring-2 focus:ring-purple-400/40
          focus:border-purple-400 transition-all duration-300
          text-white placeholder-gray-500 resize-none"
                                />
                            </div>

                            {/* ✨ Email Preview */}
                            {(subject || message) && (
                                <div className="mb-8 p-6 rounded-2xl 
        bg-linear-to-r from-sky-500/10 to-purple-500/10
        border border-white/10">

                                    <p className="text-xs text-gray-400 mb-2">
                                        Email Preview
                                    </p>

                                    <div className="bg-black/70 border border-white/10
          rounded-xl p-4 space-y-3">

                                        <div className="flex items-center gap-2">
                                            <Image
                                                src="https://duffers.netlify.app/logo.png"
                                                alt="Duffers Logo"
                                                width={36}
                                                height={36}
                                                className="w-6 h-6 rounded"
                                            />
                                            <span className="font-semibold text-sm text-white">
                                                Duffers Team
                                            </span>
                                        </div>

                                        <h3 className="font-bold text-white text-lg">
                                            {subject || "Your subject will appear here"}
                                        </h3>

                                        <p className="text-gray-300 text-sm whitespace-pre-wrap">
                                            {message || "Your message preview will appear here..."}
                                        </p>

                                    </div>
                                </div>
                            )}

                            {/* SEND BUTTON */}
                            <button
                                onClick={handleBroadcast}
                                disabled={loading}
                                className="w-full py-4 rounded-2xl
        bg-linear-to-r from-sky-400 via-cyan-400 to-purple-500
        font-semibold text-white text-lg
        hover:scale-[1.02] active:scale-95
        transition-all duration-300
        shadow-lg shadow-sky-500/20
        disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? "🚀 Sending Campaign..." : "Send Broadcast"}
                            </button>

                            {/* STATUS MESSAGE */}
                            {status && (
                                <p className={`mt-6 text-sm text-center ${status.includes("success")
                                    ? "text-green-400"
                                    : "text-red-400"
                                    }`}>
                                    {status}
                                </p>
                            )}

                        </div>
                    </div>
                </div>

                {/* 👥 SUBSCRIBERS PANEL */}
                <div className="bg-white/5 backdrop-blur-xl
        border border-white/10
        rounded-2xl p-8 shadow-xl">

                    <h2 className="text-xl font-semibold mb-4">
                        Subscribers
                    </h2>

                    {/* COUNT CARD */}
                    <div className="mb-6 p-4 rounded-xl
          bg-linear-to-r from-sky-400/20 to-purple-500/20
          border border-white/10 text-center">
                        <p className="text-3xl font-bold">
                            {subscribers.length}
                        </p>
                        <p className="text-gray-400 text-sm">
                            Total Subscribers
                        </p>
                    </div>

                    {/* EMAIL LIST */}
                    <div className="max-h-80 overflow-y-auto space-y-2 pr-2">
                        {subscribers.map((sub) => (
                            <div
                                key={sub.id}
                                className="p-2 rounded-lg
                bg-white/10 border border-white/10
                text-sm text-gray-300">
                                {sub.email}
                            </div>
                        ))}

                        {subscribers.length === 0 && (
                            <p className="text-gray-500 text-sm">
                                No subscribers yet.
                            </p>
                        )}
                    </div>

                </div>

            </div>

        </main>
    );
}