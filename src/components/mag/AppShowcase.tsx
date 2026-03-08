import Button from './Button';
import Card from './Card';

function HealthGauge({ score }: { score: number }) {
    const circumference = 2 * Math.PI * 45;
    const progress = (score / 100) * circumference;

    return (
        <div className="relative w-32 h-32 sm:w-40 sm:h-40">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="none" />
                <circle
                    cx="50"
                    cy="50"
                    r="45"
                    stroke="url(#healthGradient)"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference - progress}
                />
                <defs>
                    <linearGradient id="healthGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#22c55e" />
                        <stop offset="100%" stopColor="#16a34a" />
                    </linearGradient>
                </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl sm:text-4xl font-bold text-white">{score}</span>
                <span className="text-xs text-white/50">/100</span>
                <span className="text-xs text-green-400 mt-1">Sante</span>
            </div>
        </div>
    );
}

function StatCard({ label, value, icon }: { label: string; value: string; icon: string }) {
    return (
        <Card variant="glass" padding="sm" className="flex items-center gap-3 min-w-[140px]">
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-sm">
                {icon}
            </div>
            <div>
                <p className="text-white font-bold text-lg leading-tight">{value}</p>
                <p className="text-white/50 text-xs">{label}</p>
            </div>
        </Card>
    );
}

export default function AppShowcase() {
    return (
        <section id="features" className="relative py-20 sm:py-32 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e27] via-[#0d1640] to-[#0a0e27]" />

            <div className="relative z-10 max-w-7xl mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Text content */}
                    <div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">
                            Gerez votre
                            <br />
                            auto-entreprise.
                            <br />
                            <span className="text-blue-400">Simplement.</span>
                        </h2>
                        <p className="text-white/60 text-lg mb-8 max-w-lg">
                            MonAutoGestion remplace vos 10 outils par une seule app intelligente.
                        </p>
                        <Button variant="primary" size="lg">
                            <span>Essayer gratuitement</span>
                        </Button>
                        <p className="text-white/40 text-sm mt-3">500 credits IA offerts</p>
                    </div>

                    {/* Phone mockup */}
                    <div className="relative flex justify-center">
                        <div className="relative">
                            {/* Phone frame */}
                            <div className="w-64 sm:w-72 bg-gradient-to-b from-slate-800 to-slate-900 rounded-[2.5rem] p-2 shadow-2xl shadow-black/50 border border-white/10">
                                <div className="bg-[#0d1333] rounded-[2rem] overflow-hidden">
                                    {/* Status bar */}
                                    <div className="flex justify-between items-center px-6 pt-4 pb-2">
                                        <span className="text-white/50 text-xs">14:40</span>
                                        <div className="flex items-center gap-2">
                                            <div className="w-10 h-6 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center">
                                                <span className="text-white text-[8px] font-bold">MAG</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* App header */}
                                    <div className="px-5 pt-2 pb-4">
                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                                                <span className="text-white text-[8px] font-bold">M</span>
                                            </div>
                                            <span className="text-white text-xs font-semibold">MonAutoGestion</span>
                                        </div>

                                        {/* Health widget */}
                                        <div className="flex justify-center mb-4">
                                            <HealthGauge score={87} />
                                        </div>
                                    </div>

                                    {/* Stats */}
                                    <div className="px-4 pb-6 space-y-3">
                                        <StatCard label="Chiffre d'affaires" value="4 200 EUR" icon="CA" />
                                        <StatCard label="Jours de suite" value="30" icon="JR" />
                                    </div>
                                </div>
                            </div>

                            {/* Floating cards around phone */}
                            <div className="absolute -right-4 top-12 sm:-right-16">
                                <Card variant="glass" padding="sm" className="text-xs">
                                    <p className="text-white/50">CA</p>
                                    <p className="text-white font-bold">4 200&#8364;</p>
                                </Card>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
