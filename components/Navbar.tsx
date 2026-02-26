"use client";

import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import AuthButton from "@/components/ui/AuthButton";
import { useRouter, usePathname } from "next/navigation";
import { useRouteLoader } from "@/components/providers/RouteLoaderProvider";

export default function Navbar() {

    const router = useRouter();
    const { show, hide } = useRouteLoader();
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    // Hide navbar on auth pages
    if (pathname === "/login" || pathname === "/signup" || pathname.startsWith("/admin") || pathname.startsWith("/chat")) {
        return null;
    }

    const navLinks = [
        { name: "Chat", href: "/chat" },
        { name: "Features", href: "/features" },
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
    ];

    // 🔹 Handle Navigation With Loader
    const handleNavigation = async (href: string) => {
        show();

        await router.push(href);

        setTimeout(() => {
            hide();
        }, 400); // small delay to avoid flash
    };

    return (
        <>
            {/* NAVBAR */}
            <nav className="fixed top-0 left-0 w-full z-50">
                <div
                    className="mx-4 mt-4 rounded-2xl border border-white/10 
          bg-white/5 backdrop-blur-xl shadow-lg"
                >
                    <div className="flex items-center justify-between px-6 md:px-10 py-3">

                        {/* LOGO */}
                        <div
                            className="flex items-center gap-3 cursor-pointer"
                            onClick={() => handleNavigation("/")}
                        >
                            <Image
                                src="/logo.png"
                                alt="Duffers Logo"
                                width={42}
                                height={42}
                            />

                            <span
                                className="text-xl font-bold 
                bg-linear-to-r from-sky-400 to-purple-400 
                bg-clip-text text-transparent"
                            >
                                Duffers
                            </span>
                        </div>

                        {/* DESKTOP LINKS */}
                        <div className="hidden md:flex items-center gap-8 text-gray-400 font-medium">
                            {navLinks.map((link) => (
                                <button
                                    key={link.name}
                                    onClick={() => handleNavigation(link.href)}
                                    className="relative group"
                                >
                                    {link.name}

                                    <span
                                        className="absolute left-0 -bottom-1 h-0.5 w-0 
                    bg-linear-to-r from-sky-400 to-purple-400
                    transition-all duration-300 group-hover:w-full"
                                    />
                                </button>
                            ))}
                        </div>

                        {/* DESKTOP AUTH */}
                        <div className="hidden md:block">
                            <AuthButton />
                        </div>

                        {/* MOBILE MENU */}
                        <button
                            onClick={() => setIsOpen(true)}
                            className="md:hidden text-white"
                        >
                            <Menu size={28} />
                        </button>
                    </div>
                </div>
            </nav>

            {/* OVERLAY */}
            <div
                onClick={() => setIsOpen(false)}
                className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40
        transition-opacity duration-300
        ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
            />

            {/* DRAWER */}
            <div
                className={`fixed top-0 left-0 h-full w-72
        bg-linear-to-b from-slate-900 to-slate-800
        border-r border-white/10
        z-50 transform transition-transform duration-500 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
                {/* HEADER */}
                <div className="flex items-center justify-between p-5 border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <Image
                            src="/logo.png"
                            alt="logo"
                            width={36}
                            height={36}
                        />
                        <span className="text-lg font-semibold text-white">
                            Duffers
                        </span>
                    </div>

                    <X
                        className="text-white cursor-pointer"
                        onClick={() => setIsOpen(false)}
                    />
                </div>

                {/* LINKS */}
                <div className="flex flex-col gap-6 p-6 text-gray-200">

                    {navLinks.map((link) => (
                        <button
                            key={link.name}
                            onClick={() => {
                                setIsOpen(false);
                                handleNavigation(link.href);
                            }}
                            className="hover:text-sky-400 transition text-left"
                        >
                            {link.name}
                        </button>
                    ))}

                    {/* MOBILE AUTH */}
                    <div className="mt-6 md:hidden">
                        <AuthButton />
                    </div>

                </div>
            </div>
        </>
    );
}