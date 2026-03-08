import type { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    variant?: 'glass' | 'solid' | 'outline' | 'glow';
    className?: string;
    padding?: 'sm' | 'md' | 'lg';
}

const variantStyles = {
    glass: 'bg-white/5 backdrop-blur-xl border border-white/10',
    solid: 'bg-slate-800/80 border border-slate-700/50',
    outline: 'border border-white/10 bg-transparent',
    glow: 'bg-white/5 backdrop-blur-xl border border-blue-500/30 shadow-lg shadow-blue-500/10',
};

const paddingStyles = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
};

export default function Card({
    children,
    variant = 'glass',
    className = '',
    padding = 'md',
}: CardProps) {
    return (
        <div className={`rounded-2xl ${variantStyles[variant]} ${paddingStyles[padding]} ${className}`}>
            {children}
        </div>
    );
}
