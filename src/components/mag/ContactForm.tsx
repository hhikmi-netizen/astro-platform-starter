import { useState } from 'react';
import Button from './Button';
import Card from './Card';

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        activity: '',
        message: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
    };

    const inputStyles =
        'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/25 transition-colors';

    return (
        <section id="contact" className="relative py-20 sm:py-32">
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e27] to-[#0d1640]" />

            <div className="relative z-10 max-w-2xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                        Contactez-nous
                    </h2>
                    <p className="text-white/50 text-lg">
                        Une question ? Notre equipe vous repond en moins de 24h.
                    </p>
                </div>

                <Card variant="glass" padding="lg">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid sm:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-white/60 text-sm font-medium mb-2">
                                    Nom complet
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Jean Dupont"
                                    className={inputStyles}
                                />
                            </div>
                            <div>
                                <label className="block text-white/60 text-sm font-medium mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="jean@exemple.fr"
                                    className={inputStyles}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-white/60 text-sm font-medium mb-2">
                                Type d&apos;activite
                            </label>
                            <select
                                name="activity"
                                value={formData.activity}
                                onChange={handleChange}
                                className={inputStyles}
                            >
                                <option value="" className="bg-slate-900">Selectionnez votre activite</option>
                                <option value="btp" className="bg-slate-900">BTP / Artisanat</option>
                                <option value="consulting" className="bg-slate-900">Consulting / Freelance</option>
                                <option value="commerce" className="bg-slate-900">Commerce</option>
                                <option value="services" className="bg-slate-900">Services a la personne</option>
                                <option value="tech" className="bg-slate-900">Tech / Digital</option>
                                <option value="other" className="bg-slate-900">Autre</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-white/60 text-sm font-medium mb-2">
                                Message
                            </label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Comment pouvons-nous vous aider ?"
                                rows={4}
                                className={`${inputStyles} resize-none`}
                            />
                        </div>

                        <Button variant="primary" size="lg" className="w-full">
                            Envoyer le message
                        </Button>
                    </form>
                </Card>
            </div>
        </section>
    );
}
