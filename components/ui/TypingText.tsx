"use client";

import { useEffect, useState } from "react";

interface TypingQuotesProps {
    quotes?: string[];
    typingSpeed?: number;
    deletingSpeed?: number;
    pauseTime?: number;
}

export default function TypingQuotes({
    quotes = [],
    typingSpeed = 50,
    deletingSpeed = 30,
    pauseTime = 2000,
}: TypingQuotesProps) {
    const [quoteIndex, setQuoteIndex] = useState(0);
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    const current = quotes[quoteIndex] || "";

    useEffect(() => {
        if (!quotes.length) return; // 🛑 guard

        let timeout: NodeJS.Timeout;

        if (!isDeleting) {
            if (text.length < current.length) {
                timeout = setTimeout(() => {
                    setText(current.slice(0, text.length + 1));
                }, typingSpeed);
            } else {
                timeout = setTimeout(() => {
                    setIsDeleting(true);
                }, pauseTime);
            }
        } else {
            if (text.length > 0) {
                timeout = setTimeout(() => {
                    setText(current.slice(0, text.length - 1));
                }, deletingSpeed);
            } else {
                timeout = setTimeout(() => {
                    setIsDeleting(false);
                    setQuoteIndex((prev) => (prev + 1) % quotes.length);
                }, 0);
            }
        }

        return () => clearTimeout(timeout);
    }, [
        text,
        isDeleting,
        quoteIndex,
        quotes,
        typingSpeed,
        deletingSpeed,
        pauseTime,
        current,
    ]);

    return (
        <span>
            {text}
            <span className="animate-pulse">|</span>
        </span>
    );
}