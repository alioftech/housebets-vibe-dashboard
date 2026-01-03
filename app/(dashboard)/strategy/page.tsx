'use client';

import { useState } from 'react';
import {
    Target,
    Palette,
    ShieldCheck,
    Zap,
    Copy,
    Check,
    ArrowRight,
    Type
} from 'lucide-react';
import { toast } from 'sonner';
import { useBrand } from '@/lib/brand-context';
import { BRAND_CORE, VISUAL_SYSTEM } from '@/lib/brand-data';

export default function StrategyPage() {
    const { activeBrand } = useBrand();
    const [copied, setCopied] = useState<string | null>(null);

    const handleCopy = (text: string, label: string) => {
        navigator.clipboard.writeText(text);
        setCopied(label);
        toast.success(`${label} copied to clipboard`);
        setTimeout(() => setCopied(null), 2000);
    };

    return (
        <div className="max-w-6xl mx-auto space-y-12 pb-20">
            {/* Header section */}
            <section className="bg-bg-secondary border border-border-color rounded-2xl p-8 relative overflow-hidden">
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 text-accent-primary mb-2">
                            <Target size={18} />
                            <span className="text-xs font-bold uppercase tracking-widest">Brand Core Strategy</span>
                        </div>
                        <h1 className="text-4xl font-bold text-text-primary mb-2">{activeBrand.name} Strategy Center</h1>
                        <p className="text-text-secondary max-w-xl">
                            The visual and philosophical foundation for the {activeBrand.name} brand ecosystem.
                        </p>
                    </div>
                    <div
                        className="bg-bg-primary p-6 rounded-xl border border-border-color shadow-sm min-w-[280px] cursor-pointer hover:shadow-md transition-all group"
                        onClick={() => handleCopy(BRAND_CORE.promise, "Brand Promise")}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-[10px] font-bold text-accent-primary uppercase tracking-widest">Brand Promise</span>
                            <Copy size={14} className="text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <p className="text-xl font-bold text-text-primary leading-tight">
                            "{BRAND_CORE.promise}"
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div
                    className="bg-white border border-border-color rounded-xl p-8 hover:border-accent-primary transition-all cursor-pointer group"
                    onClick={() => handleCopy(BRAND_CORE.mission, "Mission Statement")}
                >
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-bold text-text-primary flex items-center gap-2">
                            <Zap size={20} className="text-accent-primary" />
                            Our Mission
                        </h3>
                        <Copy size={16} className="text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-text-secondary leading-relaxed italic">
                        "{BRAND_CORE.mission}"
                    </p>
                </div>

                <div
                    className="bg-white border border-border-color rounded-xl p-8 hover:border-accent-primary transition-all cursor-pointer group"
                    onClick={() => handleCopy(BRAND_CORE.vision, "Vision Statement")}
                >
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-bold text-text-primary flex items-center gap-2">
                            <Target size={20} className="text-accent-primary" />
                            Our Vision
                        </h3>
                        <Copy size={16} className="text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-text-secondary leading-relaxed italic">
                        "{BRAND_CORE.vision}"
                    </p>
                </div>
            </div>

            {/* Visual Identity System */}
            <section className="space-y-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-bg-secondary rounded-lg text-accent-primary"><Palette size={24} /></div>
                    <h2 className="text-2xl font-bold text-text-primary">Visual Identity System</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Primary Color Card */}
                    <div className="bg-white border border-border-color rounded-xl overflow-hidden group">
                        <div
                            className="h-32 flex items-end p-4 transition-transform group-hover:scale-[1.02]"
                            style={{ backgroundColor: VISUAL_SYSTEM.colors.primary.hex }}
                        >
                            <span className="text-white font-mono text-xs bg-black/20 backdrop-blur-sm px-2 py-1 rounded">
                                {VISUAL_SYSTEM.colors.primary.hex}
                            </span>
                        </div>
                        <div className="p-4">
                            <h4 className="font-bold text-text-primary mb-1">{VISUAL_SYSTEM.colors.primary.name}</h4>
                            <p className="text-[10px] text-text-secondary uppercase tracking-widest mb-3">Primary Brand Color</p>
                            <p className="text-xs text-text-secondary leading-relaxed">
                                {VISUAL_SYSTEM.colors.primary.usage}
                            </p>
                        </div>
                    </div>

                    {/* Secondary Color Card */}
                    <div className="bg-white border border-border-color rounded-xl overflow-hidden group">
                        <div
                            className="h-32 flex items-end p-4 transition-transform group-hover:scale-[1.02]"
                            style={{ backgroundColor: VISUAL_SYSTEM.colors.secondary.hex }}
                        >
                            <span className="text-white font-mono text-xs bg-black/20 backdrop-blur-sm px-2 py-1 rounded">
                                {VISUAL_SYSTEM.colors.secondary.hex}
                            </span>
                        </div>
                        <div className="p-4">
                            <h4 className="font-bold text-text-primary mb-1">{VISUAL_SYSTEM.colors.secondary.name}</h4>
                            <p className="text-[10px] text-text-secondary uppercase tracking-widest mb-3">Accent Color</p>
                            <p className="text-xs text-text-secondary leading-relaxed">
                                {VISUAL_SYSTEM.colors.secondary.usage}
                            </p>
                        </div>
                    </div>

                    {/* Accent Color Card */}
                    <div className="bg-white border border-border-color rounded-xl overflow-hidden group">
                        <div
                            className="h-32 flex items-end p-4 transition-transform group-hover:scale-[1.02]"
                            style={{ backgroundColor: VISUAL_SYSTEM.colors.accent.hex }}
                        >
                            <span className="text-white font-mono text-xs bg-black/20 backdrop-blur-sm px-2 py-1 rounded">
                                {VISUAL_SYSTEM.colors.accent.hex}
                            </span>
                        </div>
                        <div className="p-4">
                            <h4 className="font-bold text-text-primary mb-1">{VISUAL_SYSTEM.colors.accent.name}</h4>
                            <p className="text-[10px] text-text-secondary uppercase tracking-widest mb-3">Highlight Color</p>
                            <p className="text-xs text-text-secondary leading-relaxed">
                                {VISUAL_SYSTEM.colors.accent.usage}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Typography Section */}
            <section className="bg-white border border-border-color rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-8">
                    <div className="p-2 bg-bg-secondary rounded-lg text-accent-primary"><Type size={24} /></div>
                    <h2 className="text-2xl font-bold text-text-primary">Typography Standards</h2>
                </div>

                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-4">
                            <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Primary Typeface</p>
                            <h3 className="text-4xl font-bold text-text-primary font-sans">{VISUAL_SYSTEM.typography.primary.name}</h3>
                            <p className="text-sm text-text-secondary max-w-sm">
                                {VISUAL_SYSTEM.typography.primary.usage}
                            </p>
                            <div className="pt-4 flex flex-wrap gap-2 text-2xl font-sans">
                                <span className="p-2 border border-border-color rounded">Aa</span>
                                <span className="p-2 border border-border-color rounded font-bold">Bb</span>
                                <span className="p-2 border border-border-color rounded italic">Cc</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Technical Typeface</p>
                            <h3 className="text-4xl font-bold text-text-primary font-mono">{VISUAL_SYSTEM.typography.technical.name}</h3>
                            <p className="text-sm text-text-secondary max-w-sm">
                                {VISUAL_SYSTEM.typography.technical.usage}
                            </p>
                            <div className="pt-4 flex flex-wrap gap-2 text-2xl font-mono">
                                <span className="p-2 border border-border-color rounded">Code</span>
                                <span className="p-2 border border-border-color rounded font-bold">Data</span>
                                <span className="p-2 border border-border-color rounded">0123</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section>
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-bg-secondary rounded-lg text-accent-primary"><ShieldCheck size={24} /></div>
                    <h2 className="text-2xl font-bold text-text-primary">Core Brand Values</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {BRAND_CORE.values.map((v, i) => (
                        <div key={i} className="bg-white border border-border-color rounded-xl p-6 flex items-center gap-4 hover:shadow-sm transition-all">
                            <div className="w-10 h-10 rounded-full bg-bg-secondary flex items-center justify-center text-accent-primary font-bold">
                                {i + 1}
                            </div>
                            <span className="text-lg font-bold text-text-primary">{v}</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
