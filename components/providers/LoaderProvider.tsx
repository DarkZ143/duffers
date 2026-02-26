"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import GlobalLoader from "@/components/ui/GlobalLoader";

export default function LoaderProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadTimer = setTimeout(() => {
            setLoading(true);
        }, 0);

        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000); // loader duration

        return () => {
            clearTimeout(loadTimer);
            clearTimeout(timer);
        };
    }, [pathname]);

    return (
        <>
            {loading && <GlobalLoader />}
            {children}
        </>
    );
}