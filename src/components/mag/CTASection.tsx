import Button from './Button';

export default function CTASection() {
    return (
        <section className="relative py-20 sm:py-32 overflow-hidden">
            {/* Dark background with spark effects */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e27] via-[#12162e] to-[#0a0e27]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.08)_0%,transparent_50%)]" />

            {/* Spark particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {Array.from({ length: 12 }).map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 rounded-full bg-orange-400 animate-ping"
                        style={{
                            left: `${15 + Math.random() * 70}%`,
                            top: `${10 + Math.random() * 40}%`,
                            animationDelay: `${i * 0.3}s`,
                            animationDuration: `${1.5 + Math.random() * 2}s`,
                            opacity: 0.6,
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-2">
                    MonAutoGestion ne coute pas{' '}
                    <span className="relative inline-block text-white/40 italic">
                        2&#8364;/mois
                        {/* Red strike-through */}
                        <span className="absolute left-0 right-0 top-1/2 h-[3px] bg-red-500 -rotate-6" />
                    </span>
                    .
                </h2>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-10">
                    MonAutoGestion RAPPORTE{' '}
                    <span className="text-orange-400 italic">400&#8364;/mois</span>.
                </h2>

                <Button variant="primary" size="lg" className="shadow-xl shadow-blue-500/20 px-10">
                    Rejoindre les 100 000 pionniers
                </Button>

                <p className="text-white/30 text-sm italic mt-6">
                    Gratuit. Sans engagement. Sans carte bancaire.
                </p>
            </div>
        </section>
    );
}
