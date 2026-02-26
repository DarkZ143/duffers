"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Github, Twitter, Linkedin, ArrowUpRight } from "lucide-react";

export default function Footer() {
    const pathname = usePathname();
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");

     if (pathname === "/login" || pathname === "/signup" || pathname.startsWith("/admin") || pathname.startsWith("/chat")) {
        return null;
    }

    const handleSubscribe = async () => {
        if (!email) {
            setStatus("Enter email first ❌");
            return;
        }

        setLoading(true);
        setStatus("");

        try {
            const res = await fetch("/api/subscribe", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email }),
            });

            if (res.ok) {
                setStatus("Subscribed successfully 🚀");
                setEmail("");
            } else {
                const data = await res.json();
                setStatus(data.error || "Subscription failed ❌");
            }
        } catch {
            setStatus("Server error ❌");
        }

        setLoading(false);
    };


    return (
        <footer className="relative bg-black text-white overflow-hidden">

            {/* 🌊 Top Divider Glow */}
            <div className="absolute top-0 left-0 w-full h-px
      bg-linear-to-r from-transparent via-sky-500 to-transparent" />

            {/* Background Glow Orbs */}
            <div className="absolute top-20 left-1/4 w-96 h-96
      bg-sky-500/20 blur-[140px] rounded-full" />

            <div className="absolute bottom-10 right-1/4 w-96 h-96
      bg-purple-500/20 blur-[140px] rounded-full" />

            <div className="relative max-w-7xl mx-auto px-6 md:px-16 pt-28 pb-16">

                {/* 🌌 Main Grid */}
                <div className="grid md:grid-cols-5 gap-16">

                    {/* Brand Column */}
                    <div className="md:col-span-2 space-y-6">

                        <h2 className="text-3xl font-bold
            bg-linear-to-r from-sky-400 via-cyan-300 to-purple-500
            bg-clip-text text-transparent">
                            Duffers
                        </h2>

                        <p className="text-gray-400 leading-relaxed max-w-md">
                            A next-generation real-time messaging ecosystem
                            engineered for performance, privacy, and futuristic
                            digital interaction.
                        </p>

                        {/* Social Icons */}
                        <div className="flex gap-5 pt-2">

                            {[Github, Twitter, Linkedin].map((Icon, i) => (
                                <div
                                    key={i}
                                    className="p-3 rounded-xl bg-white/5 border border-white/10
                  hover:bg-linear-to-r hover:from-sky-500 hover:to-purple-500
                  hover:text-black transition cursor-pointer"
                                >
                                    <Icon size={18} />
                                </div>
                            ))}

                        </div>

                    </div>

                    {/* Product Links */}
                    <div>
                        <h4 className="font-semibold mb-5 text-white">Product</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            {["Features", "Security", "Architecture", "Updates"].map((item) => (
                                <li
                                    key={item}
                                    className="group flex items-center gap-2 cursor-pointer hover:text-white transition"
                                >
                                    {item}
                                    <ArrowUpRight
                                        size={14}
                                        className="opacity-0 group-hover:opacity-100 transition"
                                    />
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="font-semibold mb-5 text-white">Company</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            {["About", "Careers", "Blog", "Contact"].map((item) => (
                                <li
                                    key={item}
                                    className="hover:text-white transition cursor-pointer"
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}



                    {/* Newsletter */}
                    <div>
                        <h4 className="font-semibold mb-5 text-white text-center md:text-left">
                            Stay Connected
                        </h4>

                        <div className="p-6 rounded-2xl
  bg-linear-to-r from-sky-500/10 to-purple-500/10
  backdrop-blur-xl border border-white/10
  shadow-xl">

                            <p className="text-gray-400 text-sm mb-4">
                                Get product updates & security insights.
                            </p>

                            {/* Input + Button */}
                            <div className="flex flex-col gap-3">

                                {/* INPUT */}
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-4 py-2.5 rounded-xl
    bg-white/10 border border-white/20
    focus:outline-none focus:border-sky-400
    focus:ring-1 focus:ring-sky-400/40
    text-sm transition"
                                />

                                {/* BUTTON BELOW */}
                                <button
                                    onClick={handleSubscribe}
                                    disabled={loading}
                                    className="w-full py-2.5 rounded-xl
    bg-linear-to-r from-sky-400 to-purple-500
    hover:scale-[1.02] active:scale-[0.98]
    transition-all duration-200
    text-sm font-semibold
    disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {loading ? "Subscribing..." : "Subscribe"}
                                </button>

                            </div>

                            {/* STATUS */}
                            {status && (
                                <p
                                    className={`text-xs mt-3 ${status.includes("Subscribed")
                                        ? "text-green-400"
                                        : "text-red-400"
                                        }`}
                                >
                                    {status}
                                </p>
                            )}

                        </div>
                    </div>

                </div>

                {/* Divider */}
                <div className="border-t border-white/10 my-16" />

                {/* Bottom Row */}
                <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm gap-4">

                    <p>
                        © {new Date().getFullYear()} Zebra Technologies Pvt Ltd India.
                    </p>

                    <div className="flex gap-6">
                        {["Privacy Policy", "Terms", "Cookies", "Compliance"].map((item) => (
                            <span
                                key={item}
                                className="hover:text-white transition cursor-pointer"
                            >
                                {item}
                            </span>
                        ))}
                    </div>

                </div>

            </div>
        </footer>
    );
}