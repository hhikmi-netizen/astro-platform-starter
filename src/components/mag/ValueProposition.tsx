import Card from './Card';

const tools = [
    { icon: 'Comptabilite', emoji: 'CT' },
    { icon: 'Facturation', emoji: 'FA' },
    { icon: 'Email / Relances', emoji: 'EM' },
    { icon: 'Suivi Taches', emoji: 'TA' },
    { icon: 'Tresorerie', emoji: 'TR' },
    { icon: 'Automatisation', emoji: 'AU' },
    { icon: 'CRM', emoji: 'CR' },
    { icon: 'Banque', emoji: 'BQ' },
    { icon: 'Juridique', emoji: 'JU' },
    { icon: 'Cloud / Backup', emoji: 'CL' },
];

export default function ValueProposition() {
    return (
        <section id="pricing" className="relative py-20 sm:py-32 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e27] via-[#0d1640] to-[#0a0e27]" />

            <div className="relative z-10 max-w-6xl mx-auto px-4">
                <Card variant="outline" padding="lg" className="border-orange-500/20">
                    <div className="grid lg:grid-cols-2 gap-10 items-center">
                        {/* Tools grid */}
                        <div>
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-8">
                                Remplacez 10 outils par un seul
                            </h2>
                            <div className="grid grid-cols-5 gap-3">
                                {tools.map((tool) => (
                                    <div key={tool.icon} className="relative group">
                                        <div className="aspect-square rounded-xl bg-white/5 border border-white/10 flex items-center justify-center transition-all group-hover:bg-white/10">
                                            <span className="text-white/60 text-xs font-bold">{tool.emoji}</span>
                                        </div>
                                        {/* Strike-through line */}
                                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                            <div className="w-full h-[2px] bg-red-500/70 rotate-[-35deg]" />
                                        </div>
                                        <p className="text-[9px] text-white/40 text-center mt-1 truncate">{tool.icon}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* MAG + Pricing */}
                        <div className="flex flex-col items-center text-center">
                            {/* MAG Logo */}
                            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30">
                                <span className="text-white text-3xl font-extrabold">M</span>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">MAG</h3>
                            <p className="text-white/50 mb-8">Tout-en-un, propulse par l&apos;IA</p>

                            {/* Price */}
                            <div className="flex items-baseline gap-3 mb-2">
                                <span className="text-white/40 line-through text-xl">87&#8364;/mois</span>
                                <span className="text-orange-400 text-4xl font-extrabold">9,99&#8364;</span>
                                <span className="text-white/40 text-lg">/mois</span>
                            </div>
                            <p className="text-white/40 text-sm mb-6">
                                Economisez plus de 900&#8364; par an
                            </p>

                            <button className="w-full max-w-xs bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 px-8 rounded-xl transition-all shadow-lg shadow-blue-500/25 cursor-pointer">
                                Commencer maintenant
                            </button>
                        </div>
                    </div>
                </Card>
            </div>
        </section>
    );
}
