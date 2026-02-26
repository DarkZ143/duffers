/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRouteLoader } from "@/components/providers/RouteLoaderProvider";

export default function LoaderLink({
    href,
    children,
}: {
    href: string;
    children: React.ReactNode;
}) {
    const router = useRouter();
    const { show, hide } = useRouteLoader();

    const handleClick = async () => {
        show();

        await router.push(href);

        // small delay to avoid flash
        setTimeout(() => {
            hide();
        }, 500);
    };

    return (
        <button onClick={handleClick}>
            {children}
        </button>
    );
}