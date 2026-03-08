export default function InspirationQuote() {
    return (
        <section className="relative py-20 sm:py-32 overflow-hidden">
            <div className="absolute inset-0 bg-[#0a0e27]" />

            <div className="relative z-10 max-w-lg mx-auto px-4">
                {/* Warm glow background */}
                <div className="relative">
                    <div className="absolute -inset-8 bg-gradient-to-br from-orange-500/15 via-amber-500/10 to-orange-600/15 rounded-[3rem] blur-2xl" />

                    {/* Card */}
                    <div className="relative bg-gradient-to-br from-orange-900/20 via-amber-900/10 to-orange-900/20 backdrop-blur-xl border border-orange-500/20 rounded-3xl p-10 sm:p-14 text-center">
                        {/* Sunrise icon */}
                        <div className="w-12 h-12 mx-auto mb-8 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center">
                            <span className="text-2xl">🌅</span>
                        </div>

                        <blockquote>
                            <p className="text-white/80 text-xl sm:text-2xl font-medium leading-relaxed mb-2">
                                Pendant que d&apos;autres
                            </p>
                            <p className="text-white text-xl sm:text-2xl font-bold leading-relaxed mb-4">
                                <em>revent</em> de <em>liberte</em>
                            </p>
                            <p className="text-orange-400 text-5xl sm:text-6xl md:text-7xl font-extrabold leading-none mb-2">
                                vous la
                            </p>
                            <p className="text-orange-400 text-5xl sm:text-6xl md:text-7xl font-extrabold leading-none mb-6">
                                vivez.
                            </p>
                            <p className="text-white text-2xl sm:text-3xl font-bold">
                                Chaque jour.
                            </p>
                        </blockquote>
                    </div>
                </div>

                {/* Attribution */}
                <p className="text-white/30 text-sm text-center mt-8">— Sagesse pirate</p>

                {/* MAG logo */}
                <div className="flex justify-center mt-6">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                            <span className="text-white text-xs font-bold">M</span>
                        </div>
                        <span className="text-white font-bold text-lg">MAG</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
