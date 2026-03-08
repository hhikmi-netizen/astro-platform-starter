import { useState } from 'react';
import Card from './Card';

interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
    invoice?: {
        ref: string;
        client: string;
        amount: string;
    };
}

const demoMessages: ChatMessage[] = [
    {
        role: 'user',
        content: 'He Maya, redige-moi une facture de 800\u20AC pour Monsieur DUPOND',
    },
    {
        role: 'assistant',
        content: "C'est fait !",
        invoice: {
            ref: 'F-2026-0048',
            client: 'M. DUPOND',
            amount: '800\u20AC',
        },
    },
];

export default function MayaChat() {
    const [inputValue, setInputValue] = useState('');

    return (
        <section className="relative py-20 sm:py-32 overflow-hidden">
            <div className="absolute inset-0 bg-[#0a0e27]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.05)_0%,transparent_50%)]" />

            <div className="relative z-10 max-w-lg mx-auto px-4">
                <Card variant="glass" padding="sm" className="bg-[#0d1333]/90 border-white/5 overflow-hidden">
                    {/* Header */}
                    <div className="flex items-center gap-3 p-4 border-b border-white/5">
                        {/* Avatar orb */}
                        <div className="relative w-12 h-12">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 via-purple-500 to-blue-600 opacity-80" />
                            <div className="absolute inset-1 rounded-full bg-gradient-to-t from-blue-600/50 to-white/20" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="text-white font-bold text-lg">Maya</h3>
                                <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                            </div>
                            <p className="text-white/40 text-sm">Assistant AI pour MonAutoGestion</p>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="p-4 space-y-4 min-h-[300px]">
                        {demoMessages.map((msg, i) => (
                            <div
                                key={i}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[85%] ${
                                        msg.role === 'user'
                                            ? 'bg-white/10 border border-white/10 rounded-2xl rounded-br-md'
                                            : ''
                                    }`}
                                >
                                    {msg.role === 'user' && (
                                        <p className="text-white text-sm p-4">{msg.content}</p>
                                    )}

                                    {msg.role === 'assistant' && (
                                        <div>
                                            <p className="text-white/80 text-sm mb-3">{msg.content}</p>

                                            {msg.invoice && (
                                                <Card variant="glass" padding="md" className="bg-white/5 border-blue-500/20">
                                                    {/* Sparkle background effect */}
                                                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(59,130,246,0.1)_0%,transparent_60%)]" />

                                                    <div className="relative">
                                                        <div className="flex items-center gap-2 mb-3">
                                                            <span className="text-green-400">✅</span>
                                                            <span className="text-white font-bold text-sm">
                                                                Facture {msg.invoice.ref} creee
                                                            </span>
                                                        </div>
                                                        <p className="text-white/60 text-sm">
                                                            Client : {msg.invoice.client}
                                                        </p>
                                                        <p className="text-white/60 text-sm">
                                                            Montant : <span className="text-orange-400 font-bold text-base">{msg.invoice.amount}</span>
                                                        </p>

                                                        <div className="flex gap-2 mt-4">
                                                            <button className="flex-1 bg-white/10 hover:bg-white/15 border border-white/10 text-white text-sm font-medium py-2 px-4 rounded-xl transition-colors cursor-pointer">
                                                                Voir la facture
                                                            </button>
                                                            <button className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 text-sm font-medium py-2 px-4 rounded-xl transition-colors cursor-pointer">
                                                                Modifier
                                                            </button>
                                                        </div>
                                                    </div>
                                                </Card>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t border-white/5">
                        <div className="flex items-center gap-3 bg-white/5 border border-blue-500/20 rounded-2xl px-4 py-3">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Ecrivez un message a Maya..."
                                className="flex-1 bg-transparent text-white placeholder-white/30 text-sm focus:outline-none"
                            />
                            <button className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer shrink-0">
                                <svg className="w-4 h-4 text-white/40" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </Card>
            </div>
        </section>
    );
}
