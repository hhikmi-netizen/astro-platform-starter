import Button from './Button';

const floatingBubbles = [
    { text: 'Devis cree en 3 min...', position: 'top-1/4 left-4 sm:left-16' },
    { text: '3 prospects qualifies...', position: 'top-1/4 right-4 sm:right-16' },
    { text: 'Standard: 12 appels traites', position: 'bottom-1/4 left-4 sm:left-12' },
    { text: 'Score sante 87/100', position: 'bottom-1/4 right-4 sm:right-12' },
];

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e27] via-[#0d1333] to-[#0a0e27]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.08)_0%,transparent_70%)]" />

            <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
                {/* Headline */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
                    Maya. Votre equipe de 10 personnes.
                    <br />
                    <span className="whitespace-nowrap">
                        Pour <span className="text-orange-400">2&#8364;/mois</span>.
                    </span>
                </h1>

                <p className="text-white/60 text-lg sm:text-xl max-w-2xl mx-auto mb-10">
                    L&apos;assistante IA qui gere votre auto-entreprise. Facturation, CRM,
                    comptabilite, juridique — tout en un.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
                    <Button variant="primary" size="lg">
                        Essayer gratuitement
                    </Button>
                    <Button variant="outline" size="lg">
                        Voir la demo
                    </Button>
                </div>

                {/* Glowing orb */}
                <div className="relative mx-auto w-48 h-48 sm:w-64 sm:h-64 mb-8">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400 via-blue-500 to-purple-600 opacity-80 blur-sm" />
                    <div className="absolute inset-2 rounded-full bg-gradient-to-br from-blue-300 via-blue-500 to-indigo-600 opacity-90" />
                    <div className="absolute inset-4 rounded-full bg-gradient-to-t from-blue-600/50 to-white/20" />
                    {/* Pulse rings */}
                    <div className="absolute -inset-4 rounded-full border border-blue-400/20 animate-ping" style={{ animationDuration: '3s' }} />
                    <div className="absolute -inset-8 rounded-full border border-blue-400/10 animate-ping" style={{ animationDuration: '4s' }} />
                </div>

                {/* Floating bubbles */}
                <div className="absolute inset-0 pointer-events-none hidden sm:block">
                    {floatingBubbles.map((bubble) => (
                        <div
                            key={bubble.text}
                            className={`absolute ${bubble.position} bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-5 py-3 text-white/90 text-sm font-medium shadow-lg`}
                        >
                            {bubble.text}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
