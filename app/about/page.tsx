import Image from 'next/image';
import TypingQuotes from '@/components/ui/TypingText';

export default function AboutPage() {
    return (
        <main className="bg-black text-white">

            {/* HERO */}
            <section className="relative py-32 px-6 md:px-16 overflow-hidden">

                {/* Glow Orbs */}
                <div className="absolute top-10 left-20 w-96 h-96
        bg-sky-500/20 blur-[140px] rounded-full" />

                <div className="absolute bottom-0 right-20 w-96 h-96
        bg-purple-500/20 blur-[140px] rounded-full" />

                <div className="relative max-w-5xl mx-auto text-center space-y-6">

                    <h1 className="text-5xl md:text-7xl font-bold leading-tight">

                        Building the Future of
                        <span className="block bg-linear-to-r
            from-sky-400 via-cyan-300 to-purple-500
            bg-clip-text text-transparent">

                            Digital Communication

                        </span>

                    </h1>

                    <p className="text-gray-400 text-lg max-w-3xl mx-auto">

                        Duffers is a next-generation messaging platform
                        designed to redefine how people connect, collaborate,
                        and communicate in the digital era.

                    </p>

                </div>
            </section>

            {/* OUR STORY */}
            <section className="py-24 px-6 md:px-16
      border-t border-white/10">

                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold">
                            Our Mission
                        </h2>

                        <p className="text-gray-400 leading-relaxed">
                            Our mission is to empower communication through
                            secure, scalable, and immersive messaging technology.
                            Duffers bridges the gap between performance and
                            design, delivering a seamless digital conversation
                            experience.
                        </p>

                        <p className="text-gray-400 leading-relaxed">
                            We believe messaging should feel natural, fast,
                            and visually intelligent — not just functional.
                        </p>
                    </div>

                    {/* Glass Card Visual */}
                    {/* Glass Card Visual */}
                    <div
                        className="bg-white/5 border border-white/10
  backdrop-blur-xl rounded-3xl p-8"
                    >
                        <p className="text-gray-300 italic leading-relaxed">

                            <TypingQuotes
                                quotes={[
                                    "We’re not building a chat app — we’re building the communication layer of the modern internet.",
                                    "Duffers connects conversations with speed, privacy, and intelligence.",
                                    "Real-time messaging engineered for the next digital generation."
                                ]}
                                typingSpeed={40}
                                deletingSpeed={25}
                                pauseTime={2000}
                            />

                        </p>
                    </div>
                </div>
            </section>

            <div className="grid md:grid-cols-4 gap-10">

                {[
                    {
                        name: "Rahul Kumar",
                        role: "Founder & Developer",
                        image: "/rahulimg.png",
                    },
                    {
                        name: "Alex Carter",
                        role: "UI Architect",
                        image: "/sangtam.jpg",
                    },
                    {
                        name: "Sophia Lee",
                        role: "Product Manager",
                        image: "/sophia.jpg",
                    },
                    {
                        name: "Daniel Smith",
                        role: "Cloud Engineer",
                        image: "/daniel.jpg",
                    },
                ].map((member) => (

                    <div
                        key={member.name}
                        className="group relative bg-white/5 border border-white/10
      backdrop-blur-xl rounded-2xl p-6 text-center
      hover:scale-105 transition-all duration-500
      hover:bg-white/10"
                    >

                        {/* Gradient Ring */}
                        <div className="mx-auto mb-4 w-20 h-20
p-0.5 rounded-full
bg-linear-to-r from-sky-400 to-purple-500">

                            <div className="w-full h-full rounded-full overflow-hidden">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    width={80}
                                    height={80}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                        </div>
                        {/* Name */}
                        <h3 className="font-semibold text-white
      group-hover:text-sky-400 transition">
                            {member.name}
                        </h3>

                        {/* Role */}
                        <p className="text-sm text-gray-400">
                            {member.role}
                        </p>

                        {/* Hover Glow */}
                        <div className="absolute inset-0 rounded-2xl
      opacity-0 group-hover:opacity-100
      bg-linear-to-r from-sky-500/20 to-purple-500/20
      blur-xl transition pointer-events-none" />

                    </div>

                ))}

            </div>

            {/* WORK CULTURE */}
            <section className="py-24 px-6 md:px-16
      border-t border-white/10">

                <div className="max-w-6xl mx-auto text-center mb-16">

                    <h2 className="text-4xl font-bold">
                        Our Work Environment
                    </h2>

                    <p className="text-gray-400 mt-3">
                        Innovation thrives where creativity meets collaboration
                    </p>

                </div>

                <div className="grid md:grid-cols-3 gap-10">

                    {[
                        {
                            title: "Remote-First Collaboration",
                            image: "/remote.jpg",
                        },
                        {
                            title: "Innovation Driven Culture",
                            image: "/inno.jpg",
                        },
                        {
                            title: "Flexible Workspaces",
                            image: "/workspace.jpg",
                        },
                    ].map((item) => (

                        <div
                            key={item.title}
                            className="group relative overflow-hidden
      rounded-2xl border border-white/10
      bg-white/5 backdrop-blur-xl
      hover:scale-[1.03] transition-all duration-500"
                        >

                            {/* IMAGE */}
                            <Image
                                src={item.image}
                                alt={item.title}
                                width={500}
                                height={256}
                                className="w-full h-64 object-cover
        group-hover:scale-110 transition duration-700"
                            />

                            {/* DARK OVERLAY */}
                            <div className="absolute inset-0
      bg-linear-to-t from-black via-black/40 to-transparent" />

                            {/* TITLE */}
                            <div className="absolute bottom-6 left-6 right-6">

                                <h3 className="text-lg font-semibold text-white
        group-hover:text-sky-400 transition">
                                    {item.title}
                                </h3>

                            </div>

                            {/* GLOW BORDER HOVER */}
                            <div className="absolute inset-0 rounded-2xl
      opacity-0 group-hover:opacity-100
      bg-linear-to-r from-sky-500/40 to-purple-500/40
      blur-xl transition" />

                        </div>

                    ))}

                </div>
            </section>

        </main>
    );
}