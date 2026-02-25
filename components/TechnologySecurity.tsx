export default function TechnologySecurity() {
    return (
        <section className="relative py-28 px-6 md:px-16
    bg-black text-white overflow-hidden">

            {/* Glow Background */}
            <div className="absolute top-20 right-20 w-80 h-80
      bg-purple-500/20 blur-3xl rounded-full" />

            <div className="absolute bottom-10 left-20 w-80 h-80
      bg-sky-500/20 blur-3xl rounded-full" />

            <div className="relative z-10 max-w-7xl mx-auto">

                {/* Heading */}
                <div className="text-center space-y-4 mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold">
                        Built With Modern Technology &
                        <span className="block bg-linear-to-r from-sky-400 to-purple-500
            bg-clip-text text-transparent">
                            Enterprise-Grade Security
                        </span>
                    </h2>

                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Duffers is engineered using scalable web technologies
                        with a strong focus on encryption, data privacy,
                        and performance optimization.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

                    {/* Tech Stack Card */}
                    <div className="bg-white/5 border border-white/10
          backdrop-blur-xl rounded-2xl p-6
          hover:bg-white/10 transition">

                        <h3 className="text-xl font-semibold mb-3">
                            ⚙️ Modern Tech Stack
                        </h3>

                        <ul className="text-gray-400 space-y-2 text-sm">
                            <li>• Next.js + TypeScript Frontend</li>
                            <li>• Laravel Backend API</li>
                            <li>• SQL Server Database</li>
                            <li>• Real-time WebSocket Engine</li>
                        </ul>
                    </div>

                    {/* Encryption Card */}
                    <div className="bg-white/5 border border-white/10
          backdrop-blur-xl rounded-2xl p-6
          hover:bg-white/10 transition">

                        <h3 className="text-xl font-semibold mb-3">
                            🔐 End-to-End Encryption
                        </h3>

                        <p className="text-gray-400 text-sm leading-relaxed">
                            Messages and shared media are encrypted during
                            transmission using secure HTTPS and token-based
                            authentication. Your conversations remain private
                            and protected.
                        </p>
                    </div>

                    {/* Security Card */}
                    <div className="bg-white/5 border border-white/10
          backdrop-blur-xl rounded-2xl p-6
          hover:bg-white/10 transition">

                        <h3 className="text-xl font-semibold mb-3">
                            🛡️ Secure Authentication
                        </h3>

                        <p className="text-gray-400 text-sm leading-relaxed">
                            Token-based authentication ensures secure login
                            sessions with protection against unauthorized
                            access and API abuse.
                        </p>
                    </div>

                    {/* Cloud Sync */}
                    <div className="bg-white/5 border border-white/10
          backdrop-blur-xl rounded-2xl p-6
          hover:bg-white/10 transition">

                        <h3 className="text-xl font-semibold mb-3">
                            ☁️ Cloud Synchronization
                        </h3>

                        <p className="text-gray-400 text-sm leading-relaxed">
                            Real-time synchronization ensures instant message
                            delivery across devices without refresh.
                        </p>
                    </div>

                    {/* File Security */}
                    <div className="bg-white/5 border border-white/10
          backdrop-blur-xl rounded-2xl p-6
          hover:bg-white/10 transition">

                        <h3 className="text-xl font-semibold mb-3">
                            📁 Secure File Handling
                        </h3>

                        <p className="text-gray-400 text-sm leading-relaxed">
                            Uploaded files are validated, scanned, and stored
                            securely with controlled access and size limits
                            up to 60MB.
                        </p>
                    </div>

                    {/* Scalability */}
                    <div className="bg-white/5 border border-white/10
          backdrop-blur-xl rounded-2xl p-6
          hover:bg-white/10 transition">

                        <h3 className="text-xl font-semibold mb-3">
                            🚀 Scalable Architecture
                        </h3>

                        <p className="text-gray-400 text-sm leading-relaxed">
                            Designed to handle growing users and message loads
                            using optimized database queries and efficient
                            server-side processing.
                        </p>
                    </div>

                </div>

            </div>
        </section>
    );
}