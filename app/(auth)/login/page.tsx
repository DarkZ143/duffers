"use client";

import { useState } from "react";
import { auth, db } from "@/lib/firebase";
import Image from "next/image";
import {
    GoogleAuthProvider,
    signInWithPopup,
} from "firebase/auth";
import {
    doc,
    setDoc,
    serverTimestamp,
} from "firebase/firestore";
import { useRouter } from "next/navigation";

export default function GoogleAuthPage() {
    const [legalOpen, setLegalOpen] = useState<
        "terms" | "privacy" | null
    >(null);
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");

    const handleGoogleAuth = async () => {
        setLoading(true);
        setStatus("");

        try {
            const provider = new GoogleAuthProvider();

            const result = await signInWithPopup(
                auth,
                provider
            );

            const user = result.user;

            // 🔥 Save / Update user in Firestore
            await setDoc(
                doc(db, "users", user.uid),
                {
                    name: user.displayName,
                    email: user.email,
                    photo: user.photoURL,
                    createdAt: serverTimestamp(),
                },
                { merge: true }
            );

            setStatus("Authentication successful 🚀");

            // Redirect to chat
            router.push("/chat");

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            setStatus(error.message);
        }

        setLoading(false);
    };

    return (
        <main className="min-h-screen bg-black flex items-center justify-center px-6 relative overflow-hidden">

            {/* 🌌 Glow Background */}
            <div className="absolute w-125 h-125
      bg-purple-500/20 blur-[140px] rounded-full" />

            <div className="relative w-full max-w-md">

                {/* Gradient Border */}
                <div className="p-px rounded-3xl
        bg-linear-to-r from-sky-500 via-purple-500 to-cyan-400">

                    {/* Glass Card */}
                    <div className="bg-black/70 backdrop-blur-2xl
          border border-white/10 rounded-3xl p-10 shadow-2xl">

                        {/* 🔷 Logo + Title */}
                        <div className="flex flex-col items-center mb-10">

                            <Image
                                src="https://duffers.netlify.app/logo.png"
                                alt="Duffers Logo"
                                width={64}
                                height={64}
                                className="w-16 h-16 mb-4"
                            />

                            <h1 className="text-2xl font-bold
              bg-linear-to-r from-sky-400 to-purple-500
              bg-clip-text text-transparent">
                                Continue with Google
                            </h1>

                            <p className="text-gray-400 text-sm mt-2 text-center">
                                One-click secure authentication
                            </p>

                        </div>

                        {/* 🔐 Auth Buttons */}
                        <div className="space-y-6">

                            {/* Login Button */}
                            <button
                                onClick={handleGoogleAuth}
                                disabled={loading}
                                className="w-full py-3 rounded-xl
                bg-white text-black font-semibold
                hover:bg-gray-200 transition
                flex items-center justify-center gap-3
                disabled:opacity-50 cursor-pointer"
                            >
                                <Image
                                    src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                                    className="w-5 h-5"
                                    width={20}
                                    height={20}
                                    alt="Google Logo"
                                />

                                {loading
                                    ? "Connecting..."
                                    : "Continue with Google"}
                            </button>

                            {/* Divider */}
                            <div className="flex items-center gap-4">

                                <div className="flex-1 h-px bg-white/20" />

                                <span className="text-xs text-gray-400">
                                    OR
                                </span>

                                <div className="flex-1 h-px bg-white/20" />

                            </div>

                            {/* Signup Button */}
                            <button
                                onClick={handleGoogleAuth}
                                disabled={loading}
                                className="w-full py-3 rounded-xl
                border border-white/20
                text-white font-semibold
                hover:bg-white/10 transition
                flex items-center justify-center gap-3
                disabled:opacity-50 cursor-pointer"
                            >
                                <Image
                                    src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                                    className="w-5 h-5"
                                    width={20}
                                    height={20}
                                    alt="Google Logo"
                                />

                                Create account with Google
                            </button>

                        </div>

                        {/* 🔐 LEGAL POPUP */}
                        {legalOpen && (
                            <div className="fixed inset-0 z-999
  flex items-center justify-center
  bg-black/70 backdrop-blur-md px-6">

                                <div className="w-full max-w-2xl
    bg-black/90 border border-white/10
    rounded-3xl p-8 shadow-2xl
    relative max-h-[80vh]
    overflow-y-auto">

                                    {/* CLOSE */}
                                    <button
                                        onClick={() => setLegalOpen(null)}
                                        className="absolute top-4 right-4
        text-gray-400 hover:text-white text-xl"
                                    >
                                        ✕
                                    </button>

                                    {/* LOGO */}
                                    <div className="flex flex-col items-center mb-6">

                                        <Image
                                            src="https://duffers.netlify.app/logo.png"
                                            className="w-12 h-12 mb-3"
                                            width={48}
                                            height={48}
                                            alt="Duffers Logo"
                                        />

                                        <h2 className="text-xl font-bold
        bg-linear-to-r
        from-sky-400 to-purple-500
        bg-clip-text text-transparent">
                                            {legalOpen === "terms"
                                                ? "Terms of Service"
                                                : "Privacy Policy"}
                                        </h2>

                                    </div>

                                    {/* TERMS CONTENT */}
                                    {legalOpen === "terms" && (
                                        <div className="text-gray-300 text-sm space-y-4 leading-relaxed">

                                            <p>
                                                By accessing Duffers, you agree to use
                                                the platform responsibly and lawfully.
                                            </p>

                                            <p>
                                                You must not misuse messaging systems,
                                                distribute harmful content, or violate
                                                privacy of other users.
                                            </p>

                                            <p>
                                                Duffers reserves the right to suspend
                                                accounts involved in suspicious activity.
                                            </p>

                                            <p>
                                                Service availability may change without
                                                prior notice due to upgrades or maintenance.
                                            </p>

                                        </div>
                                    )}

                                    {/* PRIVACY CONTENT */}
                                    {legalOpen === "privacy" && (
                                        <div className="text-gray-300 text-sm space-y-4 leading-relaxed">

                                            <p>
                                                Duffers collects minimal user data such
                                                as authentication details and messaging
                                                metadata for platform functionality.
                                            </p>

                                            <p>
                                                We do not sell or share personal data
                                                with third parties.
                                            </p>

                                            <p>
                                                End-to-end encryption secures all chats
                                                and shared media.
                                            </p>

                                            <p>
                                                Users may request data deletion anytime.
                                            </p>

                                        </div>
                                    )}

                                </div>
                            </div>
                        )}


                        {/* 📜 Policy Text */}
                        <p className="text-xs text-gray-500 text-center mt-8 leading-relaxed">
                            By continuing, you agree to our{" "}

                            <span
                                onClick={() => setLegalOpen("terms")}
                                className="text-sky-400 cursor-pointer hover:underline"
                            >
                                Terms
                            </span>{" "}

                            &{" "}

                            <span
                                onClick={() => setLegalOpen("privacy")}
                                className="text-sky-400 cursor-pointer hover:underline"
                            >
                                Privacy Policy
                            </span>.
                        </p>

                        {/* Status */}
                        {status && (
                            <p className="mt-6 text-sm text-center text-red-400">
                                {status}
                            </p>
                        )}

                        {/* Status */}
                        {status && (
                            <p className="mt-6 text-sm text-center text-red-400">
                                {status}
                            </p>
                        )}

                    </div>
                </div>

            </div>
        </main>
    );
}