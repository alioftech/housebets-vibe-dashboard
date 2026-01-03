import {
    Target,
    Layers,
    Zap,
    ArrowUpRight,
    Hammer,
    Rocket
} from 'lucide-react';
import Link from 'next/link';
import { BRAND_CORE, CORE_VIBES } from '@/lib/brand-data';

export default function Home() {
    return (
        <div className="max-w-7xl mx-auto space-y-16 animate-fadeIn pb-12 px-8">

            {/* 1. Header & Brand Statement */}
            <div className="max-w-3xl">
                <div className="flex items-center gap-2 mb-4">
                    <span className="w-2 h-2 rounded-full bg-accent-primary animate-pulse"></span>
                    <span className="text-xs font-bold text-accent-primary uppercase tracking-widest">Command Center</span>
                </div>
                <h1 className="text-5xl font-bold text-text-primary leading-[1.1] mb-6 font-sans tracking-tight">
                    {BRAND_CORE.promise}
                </h1>
                <p className="text-xl text-text-secondary leading-relaxed">
                    {BRAND_CORE.extendedPromise}
                </p>
            </div>

            {/* 2. Core Navigation Systems */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* System 1: Strategy Core */}
                <Link href="/strategy" className="group h-full">
                    <div className="h-full bg-bg-primary border border-border-color rounded-2xl p-8 hover:border-accent-primary hover:shadow-lg transition-all relative overflow-hidden flex flex-col">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-primary/5 rounded-bl-full -mr-16 -mt-16 opacity-50 group-hover:scale-110 transition-transform duration-700 ease-out"></div>

                        <div className="relative z-10 flex-1">
                            <div className="w-14 h-14 bg-text-primary rounded-xl flex items-center justify-center text-bg-primary mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                <Target size={28} />
                            </div>

                            <h2 className="text-3xl font-bold text-text-primary mb-3 group-hover:text-accent-primary transition-colors">
                                Strategy Core
                            </h2>
                            <p className="text-text-secondary text-lg mb-8 leading-relaxed max-w-md">
                                The brain of your operation. Define your identity, calibrate your voice, and access your master plan.
                            </p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-bg-secondary text-text-secondary border border-border-color rounded-full">Identity</span>
                                <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-bg-secondary text-text-secondary border border-border-color rounded-full">Voice</span>
                                <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-bg-secondary text-text-secondary border border-border-color rounded-full">Visual System</span>
                            </div>
                        </div>
                    </div>
                </Link>

                {/* System 2: Asset Vault */}
                <Link href="/gallery" className="group h-full">
                    <div className="h-full bg-bg-primary border border-border-color rounded-2xl p-8 hover:border-accent-primary hover:shadow-lg transition-all relative overflow-hidden flex flex-col">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-primary/5 rounded-bl-full -mr-16 -mt-16 opacity-50 group-hover:scale-110 transition-transform duration-700 ease-out"></div>

                        <div className="relative z-10 flex-1">
                            <div className="w-14 h-14 bg-accent-primary rounded-xl flex items-center justify-center text-bg-primary mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                <Layers size={28} />
                            </div>

                            <h2 className="text-3xl font-bold text-text-primary mb-3 group-hover:text-accent-primary transition-colors">
                                Asset Vault
                            </h2>
                            <p className="text-text-secondary text-lg mb-8 leading-relaxed max-w-md">
                                Your digital assembly line. Access, customize, and deploy brand-compliant assets instantly.
                            </p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-bg-secondary text-text-secondary border border-border-color rounded-full">Templates</span>
                                <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-bg-secondary text-text-secondary border border-border-color rounded-full">Customizer</span>
                                <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-bg-secondary text-text-secondary border border-border-color rounded-full">Asset Prep</span>
                            </div>
                        </div>
                    </div>
                </Link>
            </div>

            {/* 3. Principles / Vibes Grid */}
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-text-primary">Operational Principles</h3>
                    <div className="h-px bg-border-color flex-1 ml-8"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {CORE_VIBES.map((vibe, i) => {
                        const IconComponent = vibe.icon === 'Zap' ? Zap : vibe.icon === 'Hammer' ? Hammer : Rocket;
                        return (
                            <div key={i} className="bg-bg-secondary border border-border-color rounded-xl p-6 hover:-translate-y-1 transition-all">
                                <IconComponent className="text-accent-primary mb-4" size={24} />
                                <h4 className="text-lg font-bold text-text-primary mb-2">{vibe.title}</h4>
                                <p className="text-sm text-text-secondary">
                                    {vibe.desc}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* 4. Help / Status Area */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-border-color">
                <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center text-success shrink-0 font-bold">1</div>
                    <div>
                        <h5 className="font-bold text-text-primary mb-1">Brand OS Connected</h5>
                        <p className="text-xs text-text-secondary">All systems operational and synced with your brand core.</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-accent-primary/10 flex items-center justify-center text-accent-primary shrink-0 font-bold">2</div>
                    <div>
                        <h5 className="font-bold text-text-primary mb-1">Active Design System</h5>
                        <p className="text-xs text-text-secondary">Latest tokens applied across all components.</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-accent-secondary/10 flex items-center justify-center text-accent-secondary shrink-0 font-bold">3</div>
                    <div>
                        <h5 className="font-bold text-text-primary mb-1">Infinite Production</h5>
                        <p className="text-xs text-text-secondary">Start shipping assets from the Asset Vault.</p>
                    </div>
                </div>
            </div>

        </div>
    );
}
