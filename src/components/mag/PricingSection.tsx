import Card from './Card';
import Button from './Button';

interface PricingPlan {
    name: string;
    price: string;
    billing: string;
    features: string[];
    cta: string;
    popular?: boolean;
    borderColor: string;
    btnVariant: 'primary' | 'secondary' | 'outline';
}

const plans: PricingPlan[] = [
    {
        name: 'ESSENTIEL',
        price: '2\u20AC',
        billing: 'par mois, facture annuellement',
        features: [
            'Suivi des depenses basique',
            "Alertes d'entretien",
            "Gestion d'un vehicule",
            'Rapports mensuels simples',
            'Support par email',
        ],
        cta: 'Choisir Essentiel',
        borderColor: 'border-white/10',
        btnVariant: 'outline',
    },
    {
        name: 'PRO',
        price: '9,99\u20AC',
        billing: 'par mois, facture annuellement',
        features: [
            "Tout de l'Essentiel",
            "Gestion multi-vehicules (jusqu'a 5)",
            'Suivi kilometrique avance',
            'Estimation de la valeur',
            'Historique complet des reparations',
            'Notifications push personnalisees',
            'Export de donnees CSV',
            'Support prioritaire 24/7',
        ],
        cta: 'Commencer avec Pro',
        popular: true,
        borderColor: 'border-blue-500/40',
        btnVariant: 'primary',
    },
    {
        name: 'PREMIUM',
        price: '19,99\u20AC',
        billing: 'par mois, facture annuellement',
        features: [
            'Tout du Pro',
            'Gestion illimitee de vehicules',
            'Analyse predictive des couts',
            'Integration avec services tiers',
            "Rappels d'assurance et CT",
            'Gestion de flotte pour entreprises',
            'Acces API complet',
            'Tableau de bord personnalise',
            'Gestion des documents numerises',
            'Formation et onboarding dedies',
            'Gestionnaire de compte dedie',
        ],
        cta: 'Passer au Premium',
        borderColor: 'border-yellow-500/40',
        btnVariant: 'secondary',
    },
];

const includedFeatures = [
    { icon: '🔒', label: 'Securite des donnees' },
    { icon: '☁️', label: 'Sauvegarde automatique' },
    { icon: '📱', label: 'Application mobile' },
    { icon: '🔄', label: 'Mises a jour gratuites' },
];

export default function PricingSection() {
    return (
        <section id="pricing-plans" className="relative py-20 sm:py-32 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e27] via-[#0d1333] to-[#0a0e27]" />

            <div className="relative z-10 max-w-7xl mx-auto px-4">
                {/* Cards */}
                <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                    {plans.map((plan) => (
                        <div key={plan.name} className="relative">
                            {/* Popular badge */}
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                                    <span className="bg-blue-500 text-white text-sm font-semibold px-5 py-1.5 rounded-full shadow-lg shadow-blue-500/30">
                                        Le plus populaire
                                    </span>
                                </div>
                            )}

                            <Card
                                variant="glass"
                                padding="lg"
                                className={`h-full flex flex-col ${plan.borderColor} ${
                                    plan.popular ? 'ring-1 ring-blue-500/30 bg-blue-500/5' : ''
                                }`}
                            >
                                {/* Plan name */}
                                <h3 className="text-white/60 text-sm font-bold tracking-widest uppercase mb-4">
                                    {plan.name}
                                </h3>

                                {/* Price */}
                                <div className="mb-1">
                                    <span className="text-4xl sm:text-5xl font-extrabold text-white">{plan.price}</span>
                                    <span className="text-white/40 text-lg">/mois</span>
                                </div>
                                <p className="text-white/30 text-sm mb-6">{plan.billing}</p>

                                {/* Features */}
                                <ul className="space-y-3 mb-8 flex-1">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-2">
                                            <span className="text-green-400 text-sm mt-0.5 shrink-0">✅</span>
                                            <span className="text-white/70 text-sm">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA */}
                                <Button variant={plan.btnVariant} size="lg" className="w-full">
                                    {plan.cta}
                                </Button>
                            </Card>
                        </div>
                    ))}
                </div>

                {/* Included in all */}
                <div className="text-center mt-16">
                    <p className="text-white/60 text-lg font-medium mb-4">Tous les plans incluent...</p>
                    <div className="flex flex-wrap items-center justify-center gap-6">
                        {includedFeatures.map((f) => (
                            <span key={f.label} className="flex items-center gap-2 text-white/50 text-sm">
                                <span>{f.icon}</span>
                                {f.label}
                            </span>
                        ))}
                    </div>
                    <div className="mt-8">
                        <Button variant="primary" size="lg">
                            Commencer gratuitement
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
