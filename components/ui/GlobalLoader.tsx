"use client";

export default function GlobalLoader() {
    return (
        <div className="fixed inset-0 z-9999
    flex items-center justify-center
    bg-gray-900/50 backdrop-blur-md">

            {/* CENTER BOX */}
            <div className="loader-box">

                <div className="Strich1">
                    <div className="Strich2">

                        <div className="bubble"></div>
                        <div className="bubble1"></div>
                        <div className="bubble2"></div>
                        <div className="bubble3"></div>
                        <div className="bubble4"></div>

                    </div>
                </div>

            </div>

        </div>
    );
}