/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function DataConsentPopup() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem(
            "duffers_data_consent"
        );

        if (!consent) {
            setVisible(true);
        }
    }, []);

    const acceptConsent = () => {
        localStorage.setItem(
            "duffers_data_consent",
            "accepted"
        );
        setVisible(false);
    };

    const declineConsent = () => {
        localStorage.setItem(
            "duffers_data_consent",
            "declined"
        );
        setVisible(false);
    };

    if (!visible) return null;

    return (
        <div className="fixed inset-0 z-999
    flex items-center justify-center
    bg-black/60 backdrop-blur-md px-6">

            {/* Popup Card */}
            <div className="w-full max-w-lg
      bg-black/80 backdrop-blur-2xl
      border border-white/10
      rounded-3xl p-8 shadow-2xl
      relative overflow-hidden">

                {/* Glow Border */}
                <div className="absolute inset-0
        rounded-3xl p-px
        bg-linear-to-r from-sky-500
        via-purple-500 to-cyan-400
        -z-10" />

                {/* Logo */}
                <div className="flex flex-col items-center mb-6">

                    <Image
                        src="https://duffers.netlify.app/logo.png"
                        alt="Duffers"
                        width={56}
                        height={56}
                        className="w-14 h-14 mb-3"
                    />


                    <h2 className="text-xl font-bold
          bg-linear-to-r from-sky-400 to-purple-500
          bg-clip-text text-transparent">
                        We Value Your Privacy
                    </h2>

                </div>

                {/* Content */}
                <p className="text-gray-300 text-sm leading-relaxed text-center mb-6">

                    Duffers collects limited user data such as
                    authentication details, messaging metadata,
                    and usage analytics to improve platform
                    performance, security, and user experience.

                    <br /><br />

                    By continuing, you agree to our{" "}
                    <span className="text-sky-400 cursor-pointer">
                        Terms of Service
                    </span>{" "}
                    and{" "}
                    <span className="text-sky-400 cursor-pointer">
                        Privacy Policy
                    </span>.
                </p>

                {/* Buttons */}
                <div className="flex gap-4 flex-col sm:flex-row">

                    {/* Decline */}
                    <button
                        onClick={declineConsent}
                        className="flex-1 py-3 rounded-xl
            border border-white/20
            text-gray-300 font-medium
            hover:bg-white/10 transition"
                    >
                        Decline
                    </button>

                    {/* Accept */}
                    <button
                        onClick={acceptConsent}
                        className="flex-1 py-3 rounded-xl
            bg-linear-to-r
            from-sky-400 to-purple-500
            font-semibold text-white
            hover:scale-105 transition"
                    >
                        Accept & Continue
                    </button>

                </div>

            </div>
        </div>
    );
}