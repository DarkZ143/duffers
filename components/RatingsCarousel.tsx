"use client";

export default function RatingsCarousel() {
    const reviews = [
        {
            name: "Alex Carter",
            role: "Product Designer",
            review:
                "Duffers completely changed how our team communicates. Fast, secure, and visually stunning.",
            rating: 5,
        },
        {
            name: "Rahul Verma",
            role: "Full Stack Dev",
            review:
                "Real-time sync is insanely fast. File sharing feels seamless even with large media.",
            rating: 5,
        },
        {
            name: "Sophia Lee",
            role: "Startup Founder",
            review:
                "The UI is futuristic and clean. Our clients love using Duffers daily.",
            rating: 4,
        },
        {
            name: "Daniel Smith",
            role: "Cloud Engineer",
            review:
                "Encryption and backend performance make Duffers enterprise ready.",
            rating: 5,
        },
    ];

    return (
        <section className="relative py-28 bg-black text-white overflow-hidden">

            {/* Heading */}
            <div className="text-center mb-16 px-6">
                <h2 className="text-4xl md:text-5xl font-bold">
                    Loved by Users Worldwide ⭐
                </h2>
                <p className="text-gray-400 mt-3">
                    Real feedback from people using Duffers daily
                </p>
            </div>

            {/* Carousel Wrapper */}
            <div className="relative">

                {/* Gradient Fade Left */}
                <div className="absolute left-0 top-0 h-full w-32
        bg-linear-to-r from-black to-transparent z-10" />

                {/* Gradient Fade Right */}
                <div className="absolute right-0 top-0 h-full w-32
        bg-linear-to-l from-black to-transparent z-10" />

                {/* Scrolling Track */}
                <div className="flex gap-8 animate-scroll-x
        w-max px-6">

                    {[...reviews, ...reviews].map((item, i) => (

                        <div
                            key={i}
                            className="min-w-[320px] max-w-[320px]
              bg-white/5 border border-white/10
              backdrop-blur-xl rounded-2xl p-6
              hover:bg-white/10 transition
              hover:-translate-y-1 hover:scale-[1.02]"
                        >

                            {/* Stars */}
                            <div className="flex mb-3">
                                {Array.from({ length: item.rating }).map((_, i) => (
                                    <span key={i}>⭐</span>
                                ))}
                            </div>

                            {/* Review */}
                            <p className="text-gray-300 text-sm leading-relaxed mb-4">
                                {item.review}
                            </p>

                            {/* User */}
                            <div>
                                <p className="font-semibold">{item.name}</p>
                                <p className="text-xs text-gray-400">{item.role}</p>
                            </div>

                        </div>

                    ))}

                </div>
            </div>
        </section>
    );
}