/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useLayoutEffect, useState } from "react";

export default function CookieConsent() {
    const [visible, setVisible] = useState(false);
    const [mounted, setMounted] = useState(false);

    useLayoutEffect(() => {
        const consent = localStorage.getItem("duffers_cookie_consent");

        if (!consent) {
            setVisible(true);
        }

        setMounted(true);
    }, []);

    const handleAccept = () => {
        localStorage.setItem("duffers_cookie_consent", "accepted");
        setVisible(false);
    };

    const handleReject = () => {
        localStorage.setItem("duffers_cookie_consent", "rejected");
        setVisible(false);
    };

    // Prevent SSR mismatch
    if (!mounted || !visible) return null;

    return (
        <div
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50
      w-[95%] md:w-150
      bg-white/5 backdrop-blur-xl
      border border-white/10
      rounded-2xl p-6
      shadow-[0_0_40px_rgba(0,0,0,0.7)]
      animate-slide-up"
        >
            <h3 className="text-lg font-semibold text-white mb-2">
                🍪 We Value Your Privacy
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed mb-5">
                Duffers uses cookies to enhance your experience,
                analyze traffic, and improve security.
            </p>

            <div className="flex justify-end gap-3">

                <button
                    onClick={handleReject}
                    className="px-4 py-2 rounded-xl
          border border-white/20 text-gray-200
          hover:bg-white/10 transition text-sm"
                >
                    Reject
                </button>

                <button
                    onClick={handleAccept}
                    className="px-4 py-2 rounded-xl
          bg-linear-to-r from-sky-400 to-purple-500
          hover:scale-105 transition text-sm font-semibold"
                >
                    Accept
                </button>

            </div>
        </div>
    );
}