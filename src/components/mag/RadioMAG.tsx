import { useState } from 'react';
import Card from './Card';

const genres = [
    { label: 'Focus', icon: '🎯', color: 'bg-blue-500 hover:bg-blue-600' },
    { label: 'Chantier', icon: '👷', color: 'bg-yellow-500 hover:bg-yellow-600' },
    { label: 'Maghreb', icon: '🌙', color: 'bg-green-500 hover:bg-green-600' },
    { label: 'Afrique', icon: '🌍', color: 'bg-red-500 hover:bg-red-600' },
];

function Equalizer() {
    const bars = [3, 5, 8, 12, 7, 14, 10, 16, 6, 13, 9, 15, 5, 11, 8, 14, 7, 12, 10, 6, 13, 9, 15, 4, 11, 8, 16, 7, 12, 10];
    return (
        <div className="flex items-end justify-center gap-[3px] h-24 sm:h-32 px-4">
            {bars.map((h, i) => (
                <div
                    key={i}
                    className="w-1.5 sm:w-2 rounded-full bg-gradient-to-t from-blue-600 via-purple-500 to-purple-400 animate-pulse"
                    style={{
                        height: `${h * 6}%`,
                        animationDelay: `${i * 0.08}s`,
                        animationDuration: `${0.8 + (i % 4) * 0.3}s`,
                    }}
                />
            ))}
        </div>
    );
}

function Slider({ value, className = '' }: { value: number; className?: string }) {
    return (
        <div className={`relative h-1.5 bg-white/10 rounded-full flex-1 ${className}`}>
            <div
                className="absolute left-0 top-0 h-full bg-blue-500 rounded-full"
                style={{ width: `${value}%` }}
            />
            <div
                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-blue-400 rounded-full shadow-lg shadow-blue-500/50 border-2 border-white/20"
                style={{ left: `${value}%`, marginLeft: '-8px' }}
            />
        </div>
    );
}

export default function RadioMAG() {
    const [activeGenre, setActiveGenre] = useState('Focus');
    const [isPlaying, setIsPlaying] = useState(true);

    return (
        <section className="relative py-20 sm:py-32 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e27] via-[#1a1040] to-[#0a0e27]" />
            {/* Subtle wave pattern overlay */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.15)_0%,transparent_60%)]" />

            <div className="relative z-10 max-w-4xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-3">
                        Radio MAG
                    </h2>
                    <p className="text-white/50 text-lg">La radio des independants</p>
                </div>

                {/* Player card */}
                <Card variant="glass" padding="lg" className="bg-black/40 border-white/5 max-w-2xl mx-auto">
                    {/* Controls row */}
                    <div className="flex items-center gap-4 mb-6">
                        {/* Progress slider */}
                        <Slider value={40} className="flex-1" />

                        {/* Play/Pause button */}
                        <button
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="w-14 h-14 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 flex items-center justify-center transition-all shrink-0 cursor-pointer"
                        >
                            {isPlaying ? (
                                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M8 5v14l11-7z" />
                                    <rect x="14" y="5" width="4" height="14" rx="1" />
                                </svg>
                            ) : (
                                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                            )}
                        </button>

                        {/* Volume */}
                        <div className="flex items-center gap-2 flex-1">
                            <svg className="w-4 h-4 text-white/50 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 8.5v7a4.47 4.47 0 002.5-3.5z" />
                            </svg>
                            <Slider value={65} />
                            <svg className="w-5 h-5 text-white/50 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 8.5v7a4.47 4.47 0 002.5-3.5zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                            </svg>
                        </div>
                    </div>

                    {/* Shuffle / Repeat icons */}
                    <div className="flex items-center justify-between text-white/30 mb-4 px-2">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z" />
                        </svg>
                        <span className="text-white/40 text-sm">40%</span>
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z" />
                        </svg>
                    </div>

                    {/* Equalizer */}
                    <Equalizer />
                </Card>

                {/* Genre buttons */}
                <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
                    {genres.map((genre) => (
                        <button
                            key={genre.label}
                            onClick={() => setActiveGenre(genre.label)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all cursor-pointer ${
                                activeGenre === genre.label
                                    ? `${genre.color} text-white shadow-lg scale-105`
                                    : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
                            }`}
                        >
                            <span>{genre.icon}</span>
                            <span>{genre.label}</span>
                        </button>
                    ))}
                </div>

                {/* Live listeners */}
                <div className="flex items-center justify-center gap-2 mt-6">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-white/50 text-sm">1 247 auditeurs en direct</span>
                </div>
            </div>
        </section>
    );
}
