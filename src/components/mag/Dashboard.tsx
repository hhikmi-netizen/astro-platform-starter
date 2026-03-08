import Card from './Card';

function HealthScore({ score }: { score: number }) {
    const circumference = 2 * Math.PI * 54;
    const progress = (score / 100) * circumference;

    return (
        <Card variant="glow" className="flex flex-col items-center gap-4">
            <h3 className="text-white/60 text-sm font-medium uppercase tracking-wide">Score Sante</h3>
            <div className="relative w-36 h-36">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="54" stroke="rgba(255,255,255,0.08)" strokeWidth="10" fill="none" />
                    <circle
                        cx="60"
                        cy="60"
                        r="54"
                        stroke="url(#dashGradient)"
                        strokeWidth="10"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={circumference - progress}
                    />
                    <defs>
                        <linearGradient id="dashGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#22c55e" />
                            <stop offset="50%" stopColor="#16a34a" />
                            <stop offset="100%" stopColor="#15803d" />
                        </linearGradient>
                    </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-white">{score}</span>
                    <span className="text-sm text-white/40">/100</span>
                </div>
            </div>
            <div className="flex items-center gap-1 text-green-400 text-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                <span>+5 ce mois</span>
            </div>
        </Card>
    );
}

function RevenueCard() {
    const months = ['Jan', 'Fev', 'Mar', 'Avr', 'Mai', 'Jun'];
    const values = [1200, 1800, 2400, 2100, 3200, 4200];
    const max = Math.max(...values);

    return (
        <Card variant="glass">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-white/60 text-sm font-medium uppercase tracking-wide">Chiffre d&apos;Affaires</h3>
                <span className="text-blue-400 text-xs font-medium bg-blue-500/10 px-2 py-1 rounded-full">
                    Ce mois +31%
                </span>
            </div>
            <p className="text-3xl font-bold text-white mb-6">4 200 &#8364;</p>
            <div className="flex items-end gap-2 h-24">
                {values.map((val, i) => (
                    <div key={months[i]} className="flex-1 flex flex-col items-center gap-1">
                        <div
                            className="w-full rounded-t-md bg-gradient-to-t from-blue-600 to-blue-400 min-h-[4px]"
                            style={{ height: `${(val / max) * 100}%` }}
                        />
                        <span className="text-[10px] text-white/40">{months[i]}</span>
                    </div>
                ))}
            </div>
        </Card>
    );
}

function ActivityCard() {
    const activities = [
        { icon: 'FA', label: 'Facture #042 envoyee', time: 'il y a 2h', color: 'bg-green-500/20 text-green-400' },
        { icon: 'CL', label: 'Nouveau client ajoute', time: 'il y a 5h', color: 'bg-blue-500/20 text-blue-400' },
        { icon: 'DV', label: 'Devis #18 accepte', time: 'Hier', color: 'bg-orange-500/20 text-orange-400' },
        { icon: 'UR', label: 'Declaration URSSAF rappel', time: 'Dans 3j', color: 'bg-red-500/20 text-red-400' },
    ];

    return (
        <Card variant="glass">
            <h3 className="text-white/60 text-sm font-medium uppercase tracking-wide mb-4">Activite Recente</h3>
            <div className="space-y-3">
                {activities.map((item) => (
                    <div key={item.label} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors">
                        <div className={`w-9 h-9 rounded-lg ${item.color} flex items-center justify-center text-xs font-bold shrink-0`}>
                            {item.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-white text-sm font-medium truncate">{item.label}</p>
                            <p className="text-white/40 text-xs">{item.time}</p>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
}

function StreakCard() {
    return (
        <Card variant="glass" className="text-center">
            <h3 className="text-white/60 text-sm font-medium uppercase tracking-wide mb-3">Serie Active</h3>
            <p className="text-5xl font-bold text-white mb-1">30</p>
            <p className="text-white/50 text-sm">jours de suite</p>
            <div className="flex justify-center gap-1 mt-4">
                {Array.from({ length: 7 }).map((_, i) => (
                    <div key={i} className="w-6 h-6 rounded bg-green-500/80 flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                    </div>
                ))}
            </div>
        </Card>
    );
}

export default function Dashboard() {
    return (
        <section className="relative py-20 sm:py-32">
            <div className="absolute inset-0 bg-[#0a0e27]" />
            <div className="relative z-10 max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
                        Votre tableau de bord
                    </h2>
                    <p className="text-white/50 text-lg max-w-xl mx-auto">
                        Tout ce dont vous avez besoin, en un coup d&apos;oeil.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <HealthScore score={87} />
                    <RevenueCard />
                    <StreakCard />
                    <div className="sm:col-span-2 lg:col-span-3">
                        <ActivityCard />
                    </div>
                </div>
            </div>
        </section>
    );
}
