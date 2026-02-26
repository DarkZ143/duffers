"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import Image from "next/image";

export default function AuthButton() {
    const router = useRouter();

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(
            auth,
            (currentUser) => {
                setUser(currentUser);
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    // ⏳ While checking auth
    if (loading) {
        return (
            <div className="px-6 py-2.5 rounded-xl
      bg-white/10 text-gray-400 animate-pulse">
                Loading...
            </div>
        );
    }

    // 🔐 If NOT logged in
    if (!user) {
        return (
            <button
                onClick={() => router.push("/login")}
                className="
        px-6 py-2.5 rounded-xl
        bg-linear-to-r from-sky-400 to-purple-500
        text-white font-semibold tracking-wide
        shadow-md hover:shadow-xl
        hover:scale-105 active:scale-95
        transition-all duration-300
        "
            >
                Login
            </button>
        );
    }

    // ✅ If Logged In → Show First Name
    const firstName =
        user.displayName?.split(" ")[0] || "User";

    return (
        <button
            onClick={() => router.push("/chat")}
            className="
      flex items-center gap-3
      px-4 py-2 rounded-xl
      bg-white/10 border border-white/20
      hover:bg-white/20 transition
      "
        >
            {/* Avatar */}
            <Image
                src={user.photoURL || "/avatar.png"}
                alt="User Avatar"
                width={36}
                height={36}
                className="w-8 h-8 rounded-full"
            />

            {/* Name */}
            <span className="text-white font-medium">
                {firstName}
            </span>
        </button>
    );
}