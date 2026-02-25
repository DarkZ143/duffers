"use client";

import { useRouter } from "next/navigation";

export default function AuthButton() {
    const router = useRouter();

    return (
        <button
            onClick={() => router.push("/login")}
            className="
      px-6 py-2.5 rounded-xl
      bg-linear-to-r from-sky-400 to-purple-500
      text-white font-semibold tracking-wide

      shadow-md
      hover:shadow-xl
      hover:scale-105

      active:scale-95
      transition-all duration-300
      "
        >
            Login
        </button>
    );
}