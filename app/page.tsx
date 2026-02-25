import Image from "next/image";
import AuthButton from "@/components/ui/AuthButton";
import TechnologySecurity from "@/components/TechnologySecurity";
import RatingsCarousel from "@/components/RatingsCarousel";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden
    bg-linear-to-br from-slate-950 via-slate-900 to-black
    text-white">

      {/* 🌌 BACKGROUND GLOW ORBS */}
      <div className="absolute top-20 left-20 w-72 h-72
      bg-sky-500/20 rounded-full blur-3xl" />

      <div className="absolute bottom-10 right-20 w-96 h-96
      bg-purple-500/20 rounded-full blur-3xl" />

      {/* HERO CONTAINER */}
      <section className="relative z-10 max-w-7xl mx-auto
      px-6 md:px-16 pt-36 pb-24">

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="space-y-8">

            {/* Badge */}
            <div className="inline-flex items-center gap-2
            px-4 py-1.5 rounded-full text-sm
            bg-white/10 border border-white/20 backdrop-blur-md">

              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Live Real-Time Messaging Platform
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">

              The Future of
              <span className="block bg-linear-to-r
              from-sky-400 via-cyan-300 to-purple-500
              bg-clip-text text-transparent">

                Seamless Communication
              </span>

            </h1>

            {/* Long Description */}
            <p className="text-gray-300 text-lg leading-relaxed max-w-xl">

              Duffers is not just a chat application — it’s a powerful
              real-time communication ecosystem designed for the modern
              internet generation.

              <br /><br />

              Share messages, high-quality images, videos, and documents
              instantly with lightning-fast delivery and enterprise-grade
              security. Built on scalable cloud architecture, Duffers
              ensures your conversations stay private, synchronized, and
              always accessible — anywhere, anytime.

            </p>

            {/* CTA */}
            <div className="flex items-center gap-4 pt-2">

              <AuthButton />

              <button className="px-6 py-2.5 rounded-xl
              border border-white/20
              hover:bg-white/10 transition">

                Explore Features
              </button>

            </div>

            {/* MINI STATS */}
            <div className="flex gap-8 pt-6 text-sm text-gray-400">

              <div>
                <p className="text-xl font-bold text-white">99.9%</p>
                Uptime
              </div>

              <div>
                <p className="text-xl font-bold text-white">60MB</p>
                File Limit
              </div>

              <div>
                <p className="text-xl font-bold text-white">Realtime</p>
                Sync
              </div>

            </div>

          </div>

          {/* RIGHT — CHAT MOCKUP */}
          <div className="relative flex justify-center">

            {/* Glow ring */}
            <div className="absolute w-105 h-105
            bg-linear-to-r from-sky-500/30 to-purple-500/30
            rounded-full blur-3xl" />

            {/* Mockup card */}
            <div className="relative bg-white/5
            border border-white/10 backdrop-blur-xl
            rounded-3xl shadow-2xl p-4">

              <Image
                src="/preview.png"
                alt="Duffers Chat Preview"
                width={520}
                height={420}
                className="rounded-xl"
              />

            </div>

            {/* Floating bubbles */}
            <div className="absolute -top-6 -left-6
            bg-sky-500 text-white px-4 py-2
            rounded-xl shadow-lg animate-bounce">

              Hello 👋
            </div>

            <div className="absolute bottom-0 -right-6
            bg-purple-500 text-white px-4 py-2
            rounded-xl shadow-lg animate-pulse">

              File Sent 📎
            </div>

          </div>

        </div>
      </section>

      {/* 🚀 XPLUS FEATURE STRIP */}
      <section className="relative border-t border-white/10
bg-white/5 backdrop-blur-md overflow-hidden">

        {/* Glow background */}
        <div className="absolute top-0 left-1/3 w-72 h-72
  bg-sky-500/20 blur-3xl rounded-full" />

        <div className="absolute bottom-0 right-1/3 w-72 h-72
  bg-purple-500/20 blur-3xl rounded-full" />

        <div className="relative max-w-7xl mx-auto px-6 md:px-16 py-14
  grid grid-cols-2 md:grid-cols-4 gap-8">

          {[
            { title: "Instant Messaging", icon: "💬" },
            { title: "Media Sharing", icon: "📎" },
            { title: "Secure Encryption", icon: "🔐" },
            { title: "Cloud Sync", icon: "☁️" },
          ].map((feature) => (

            <div
              key={feature.title}
              className="group relative p-px rounded-2xl
        bg-linear-to-r from-sky-500/40 to-purple-500/40
        hover:from-sky-500 hover:to-purple-500
        transition-all duration-500"
            >

              {/* Glass Card */}
              <div className="
        relative h-full w-full
        bg-black/60 backdrop-blur-xl
        rounded-2xl p-6 text-center
        border border-white/10

        transform transition-all duration-500
        group-hover:scale-105
        group-hover:-translate-y-1
        ">

                {/* Shine Sweep */}
                <div className="absolute inset-0
          opacity-0 group-hover:opacity-100
          transition duration-700">

                  <div className="absolute -inset-1
            bg-linear-to-r from-transparent via-white/20 to-transparent
            rotate-12 translate-x-[-120%]
            group-hover:translate-x-[120%]
            transition-transform duration-1000" />
                </div>

                {/* Icon */}
                <div className="text-3xl mb-3
          group-hover:scale-125 transition">
                  {feature.icon}
                </div>

                {/* Title */}
                <h3 className="text-sm md:text-base font-semibold
          text-gray-200 group-hover:text-white transition">
                  {feature.title}
                </h3>

              </div>
            </div>

          ))}

        </div>
      </section>
      {/* TECHNOLOGY SECURITY */}
      <TechnologySecurity />
      <RatingsCarousel />
      <Footer />



    </main>
  );
}