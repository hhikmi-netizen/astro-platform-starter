import Card from './Card';

const partners = [
    { name: 'Point P', initials: 'PP' },
    { name: 'Euromaster', initials: 'EM' },
    { name: 'Hiscox', initials: 'HX' },
    { name: 'Total', initials: 'TT' },
    { name: 'Renault', initials: 'RN' },
    { name: 'Gaumont', initials: 'GM' },
];

export default function PartnersSection() {
    return (
        <section id="partners" className="relative py-20 sm:py-32 overflow-hidden">
            <div className="absolute inset-0 bg-[#0a0e27]" />
            {/* Subtle gold gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(245,158,11,0.05)_0%,transparent_60%)]" />

            <div className="relative z-10 max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
                        Le CE des independants
                    </h2>
                    <p className="text-white/50 text-lg max-w-2xl mx-auto">
                        Exclusive benefits, substantial savings, and premium services tailored for freelancers
                        and independent professionals through our esteemed partners.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8 items-start">
                    {/* Partner logos grid */}
                    <div className="lg:col-span-2">
                        <div className="grid grid-cols-3 gap-4">
                            {partners.map((partner) => (
                                <Card key={partner.name} variant="glass" padding="md" className="flex flex-col items-center justify-center aspect-[4/3] hover:bg-white/10 transition-colors cursor-pointer">
                                    <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mb-2">
                                        <span className="text-white/70 text-lg font-bold">{partner.initials}</span>
                                    </div>
                                    <span className="text-white/70 text-sm font-semibold">{partner.name}</span>
                                </Card>
                            ))}
                        </div>

                        {/* Savings highlight */}
                        <div className="mt-8 text-center">
                            <p className="text-5xl sm:text-6xl font-extrabold text-orange-400">
                                4 847 &#8364;
                            </p>
                            <p className="text-white/50 text-lg mt-2">economises en moyenne</p>
                        </div>
                    </div>

                    {/* Premium card */}
                    <div className="relative">
                        <div className="bg-gradient-to-br from-yellow-600/20 via-orange-600/10 to-yellow-600/20 rounded-3xl border border-yellow-500/30 p-8 shadow-2xl">
                            <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-yellow-400/20 to-orange-400/20 opacity-50 blur-xl" />
                            <div className="relative">
                                <h3 className="text-2xl font-bold text-white mb-1">Club MAG</h3>
                                <p className="text-orange-400 font-semibold text-lg mb-6">Premium</p>

                                <div className="bg-white/5 rounded-2xl p-5 border border-white/10 mb-6">
                                    <p className="text-white/50 text-sm mb-1">Membre</p>
                                    <p className="text-white font-bold text-xl">Jean Dupont</p>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                                        <span className="text-white text-xs font-bold">M</span>
                                    </div>
                                    <div>
                                        <p className="text-white/80 text-sm italic">Club</p>
                                        <p className="text-orange-400 font-bold">MAG</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
