export default function QuoteSection() {
    return (
        <section className="relative py-20 sm:py-32 overflow-hidden">
            <div className="absolute inset-0 bg-[#0a0e27]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.06)_0%,transparent_60%)]" />

            <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                {/* Glass quote card */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 sm:p-16 shadow-2xl">
                    <blockquote className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-snug">
                        Seul on va plus vite.
                        <br />
                        Ensemble on va plus loin.
                        <br />
                        <span className="whitespace-nowrap">
                            Avec <span className="text-blue-400">MAG</span>, on fait les deux.
                        </span>
                    </blockquote>
                </div>

                {/* Attribution */}
                <div className="flex items-center justify-center gap-3 mt-8">
                    <span className="text-white/40 text-sm">— Maya, votre assistante IA</span>
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                            <span className="text-white text-xs font-bold">M</span>
                        </div>
                        <span className="text-white font-bold text-sm">MAG</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
