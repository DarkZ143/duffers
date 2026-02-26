"use client";

import { useState } from "react";

export default function ContactPage() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setSuccess("");

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            if (res.ok) {
                setSuccess("Message sent successfully 🚀");
                setForm({
                    name: "",
                    email: "",
                    subject: "",
                    message: "",
                });
            } else {
                setSuccess("Failed to send message ❌");
            }
        } catch {
            setSuccess("Server error ❌");
        }

        setLoading(false);
    };

    return (
        <main className="min-h-screen bg-black text-white py-32 px-6 md:px-16">
            <div className="max-w-3xl mx-auto">

                <h1 className="text-4xl font-bold mb-6
        bg-linear-to-r from-sky-400 to-purple-500
        bg-clip-text text-transparent">
                    Contact Us
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-6 bg-white/5 backdrop-blur-xl
          border border-white/10 rounded-2xl p-8"
                >

                    {/* Inputs */}
                    <input
                        name="name"
                        placeholder="Your Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-xl bg-white/10 border border-white/20"
                    />

                    <input
                        name="email"
                        type="email"
                        placeholder="Your Email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-xl bg-white/10 border border-white/20"
                    />

                    <input
                        name="subject"
                        placeholder="Subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-xl bg-white/10 border border-white/20"
                    />

                    <textarea
                        name="message"
                        placeholder="Your Message"
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-xl bg-white/10 border border-white/20"
                    />

                    {/* Progress Bar */}
                    {loading && (
                        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-linear-to-r
              from-sky-400 to-purple-500 animate-progress" />
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 rounded-xl
            bg-linear-to-r from-sky-400 to-purple-500
            font-semibold transition
            flex items-center justify-center gap-3
            hover:scale-105 disabled:opacity-70"
                    >
                        {loading ? (
                            <>
                                <span className="loader-spinner"></span>
                                Sending Message...
                            </>
                        ) : (
                            "Send Message"
                        )}
                    </button>

                    {/* Success Message */}
                    {success && (
                        <p className="text-center text-sm text-green-400">
                            {success}
                        </p>
                    )}

                </form>
            </div>
        </main>
    );
}