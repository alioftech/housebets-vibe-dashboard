'use client';

import { useState, useMemo, useRef, MouseEvent, Suspense } from 'react';
import { Download, Copy, SlidersHorizontal, Info } from 'lucide-react';
import * as htmlToImage from 'html-to-image';
import { toast } from 'sonner';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { templates, serializeSvg, svgToPngDataUrl } from '../../../lib/templates';
import { useBrand } from '@/lib/brand-context';

function GalleryPageContent() {
    const { activeBrand } = useBrand();
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const renderRef = useRef<HTMLDivElement>(null);
    const selectedRef = useRef<HTMLElement | null>(null);

    // State from URL or Defaults
    const activeGroup = searchParams.get('group') || 'All';
    const activeCategory = searchParams.get('category') || 'All';
    const [isFiltersOpen, setIsFiltersOpen] = useState(true);

    // Update URL helper
    const updateFilter = (key: 'group' | 'category', value: string) => {
        const params = new URLSearchParams(searchParams.toString());

        if (key === 'group') {
            params.set('group', value);
            params.set('category', 'All'); // Reset category on group change
        } else {
            params.set('category', value);
        }

        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    };

    // Filter templates for current brand
    const brandTemplates = useMemo(() => {
        return templates.filter(t => {
            if (t.brandId) {
                return t.brandId.includes(activeBrand.id);
            }
            return true;
        });
    }, [activeBrand]);

    // 1. Get Available Groups
    const groups = useMemo(() => {
        const g = new Set(brandTemplates.map(t => t.group || 'Other'));
        return ['All', ...Array.from(g).sort()];
    }, [brandTemplates]);

    // 2. Filter by Group
    const groupFiltered = useMemo(() => {
        if (activeGroup === 'All') return brandTemplates;
        return brandTemplates.filter(t => (t.group || 'Other') === activeGroup);
    }, [brandTemplates, activeGroup]);

    // 3. Get Available Categories (based on Group selection)
    const categories = useMemo(() => {
        const c = new Set(groupFiltered.map(t => t.category || 'Other'));
        return ['All', ...Array.from(c).sort()];
    }, [groupFiltered]);

    // 4. Filter by Category
    const finalFiltered = useMemo(() => {
        if (activeCategory === 'All') return groupFiltered;
        return groupFiltered.filter(t => (t.category || 'Other') === activeCategory);
    }, [groupFiltered, activeCategory]);

    // 5. Group by Category for Rendering
    const displayData = useMemo(() => {
        return finalFiltered.reduce((acc, t) => {
            const cat = t.category || 'Other';
            if (!acc[cat]) acc[cat] = [];
            acc[cat].push(t);
            return acc;
        }, {} as Record<string, typeof templates>);
    }, [finalFiltered]);

    // Total Items Calculation
    const totalItems = useMemo(() => {
        return finalFiltered.reduce((acc, t) => acc + t.variants.length, 0);
    }, [finalFiltered]);

    // Copy to Figma Helper
    const copyToFigma = async (target: HTMLElement) => {
        try {
            const svgEl = target.querySelector('svg') || target.closest('svg');
            let success = false;

            if (svgEl) {
                const svgString = serializeSvg(svgEl as SVGSVGElement);
                await navigator.clipboard.writeText(svgString);
                success = true;
            } else {
                const dataUrl = await htmlToImage.toSvg(target as HTMLElement);
                const svgText = decodeURIComponent(dataUrl.split(',')[1]);
                await navigator.clipboard.writeText(svgText);
                success = true;
            }

            if (success) {
                toast.success('Copied to Clipboard! Paste in Figma.');
            }
        } catch (err) {
            toast.error('Failed to copy to clipboard.');
        }
    };

    // Export Handler
    const handleExportPng = async () => {
        const target = selectedRef.current;
        if (!target) {
            toast.error('Please click on a design to select it first.');
            return;
        }

        try {
            const svgEl = target.querySelector('svg') || target.closest('svg');
            let dataUrl = '';

            if (svgEl) {
                dataUrl = await svgToPngDataUrl(svgEl as SVGSVGElement);
            } else {
                dataUrl = await htmlToImage.toPng(target as HTMLElement);
            }

            const link = document.createElement('a');
            link.download = `design-export.png`;
            link.href = dataUrl;
            link.click();
            toast.success('Exporting PNG...');
        } catch (err) {
            toast.error('Failed to export PNG.');
        }
    };

    // Copy Handler Wrapper
    const handleCopySvg = async () => {
        const target = selectedRef.current;
        if (!target || !navigator.clipboard?.writeText) {
            toast.error('Please click on a design to select it first.');
            return;
        }
        await copyToFigma(target);
    };

    const clearHighlight = () => {
        if (selectedRef.current) {
            selectedRef.current.style.outline = '';
            selectedRef.current.style.outlineOffset = '';
        }
    };

    const handleSelect = async (e: MouseEvent) => {
        const target = (e.target as HTMLElement)?.closest('.mockup-wrapper');
        if (!target || !(renderRef.current?.contains(target))) return;

        clearHighlight();
        selectedRef.current = target as HTMLElement;
        selectedRef.current.style.outline = `4px solid ${activeBrand.colors.accent}`;
        selectedRef.current.style.outlineOffset = '4px';

        // Auto-copy to Figma on click
        await copyToFigma(target as HTMLElement);
    };

    // Button styles
    const btnBase = "flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-md transition-all active:scale-95 shadow-sm";
    const btnPrimary = `${btnBase} bg-accent-primary text-white hover:opacity-90`;
    const btnSecondary = `${btnBase} border border-border-color text-text-primary hover:bg-bg-secondary bg-bg-primary`;

    return (
        <div className="flex flex-col min-h-screen bg-bg-primary">
            {/* Global Actions Header */}
            <header className="px-4 md:px-8 py-3 bg-bg-primary/95 backdrop-blur-sm z-20 sticky top-0 border-b border-border-color shadow-sm transition-all duration-300">
                <div className="max-w-[1600px] mx-auto w-full flex flex-col gap-3">
                    <div className="flex flex-row justify-between items-center gap-4">
                        {/* Left: Title + Count */}
                        <div className="flex items-center gap-3">
                            <h1 className="text-sm font-bold uppercase tracking-wider text-text-primary flex items-center gap-2">
                                Asset Vault
                                <span className="bg-bg-secondary text-text-secondary text-[10px] font-mono py-0.5 px-1.5 rounded-md border border-border-color">{totalItems}</span>
                            </h1>
                        </div>

                        {/* Right: Actions Toolbar */}
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setIsFiltersOpen(!isFiltersOpen)}
                                className={`
                                    ${btnSecondary}
                                    ${isFiltersOpen ? 'bg-bg-secondary border-accent-primary' : ''}
                                `}
                                title="Toggle Filters"
                            >
                                <SlidersHorizontal size={12} />
                                <span className="hidden sm:inline">{isFiltersOpen ? 'Hide Filters' : 'Filter'}</span>
                            </button>
                            <div className="w-px h-4 bg-border-color mx-1" />
                            <button onClick={handleExportPng} className={btnPrimary}>
                                <Download size={12} /> <span className="hidden sm:inline">Export PNG</span>
                            </button>
                            <button onClick={handleCopySvg} className={btnSecondary}>
                                <Copy size={12} /> <span className="hidden sm:inline">Copy SVG</span>
                            </button>
                        </div>
                    </div>

                    {/* Navigation Container (Collapsible) */}
                    <div className={`
                        flex flex-col gap-2 overflow-hidden transition-all duration-300 ease-in-out
                        ${isFiltersOpen ? 'max-h-[500px] opacity-100 pb-1' : 'max-h-0 opacity-0'}
                    `}>
                        {/* 1. Group Tabs */}
                        <div className="flex flex-wrap gap-1 border-b border-border-color pb-0">
                            {groups.map(group => (
                                <button
                                    key={group}
                                    onClick={() => updateFilter('group', group)}
                                    className={`
                                        text-[11px] font-bold px-3 py-1.5 border-b-2 transition-all
                                        ${activeGroup === group
                                            ? 'text-accent-primary border-accent-primary bg-bg-secondary'
                                            : 'text-text-secondary border-transparent hover:text-text-primary hover:bg-bg-secondary'
                                        }
                                    `}
                                >
                                    {group}
                                </button>
                            ))}
                        </div>

                        {/* 2. Category Pills (Sub-filter) */}
                        <div className="flex flex-wrap gap-2 pt-1">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => updateFilter('category', cat)}
                                    className={`
                                        text-[10px] font-semibold px-2.5 py-1 rounded-md whitespace-nowrap transition-all border flex-shrink-0
                                        ${activeCategory === cat
                                            ? 'bg-accent-primary text-white border-accent-primary'
                                            : 'bg-bg-primary text-text-secondary border-border-color hover:bg-bg-secondary'
                                        }
                                    `}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 px-4 md:px-8 mt-8" ref={renderRef} onClick={handleSelect}>
                <div className="max-w-[1600px] mx-auto pb-32">
                    {Object.entries(displayData).map(([category, catTemplates]) => (
                        <div key={category} className="mb-24">
                            {/* Category Header */}
                            <h2 className="text-2xl font-bold mb-10 flex items-center gap-4 text-text-primary">
                                <div className="w-2 h-8 rounded-full bg-accent-primary"></div>
                                {category}
                            </h2>

                            {/* Template Sets in this Category */}
                            <div className="flex flex-col gap-20">
                                {catTemplates.map((template) => (
                                    <div key={template.id}>
                                        <div className="mb-8 pl-4 border-l-4 border-accent-primary/20">
                                            <h3 className="text-xl font-bold text-text-primary">{template.label}</h3>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 gap-y-12">
                                            {template.variants.map(variant => (
                                                <div key={`${template.id}-${variant.id}`} className="flex flex-col gap-4 group">
                                                    <div className="text-xs font-bold uppercase tracking-wider pl-1 text-text-secondary flex items-center gap-2">
                                                        {variant.label}
                                                        <Info size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                                    </div>
                                                    <div
                                                        className="mockup-wrapper border border-border-color rounded-2xl shadow-sm hover:shadow-xl hover:border-accent-primary transition-all duration-300 cursor-pointer bg-bg-secondary/20 relative"
                                                    >
                                                        {/* Hover Overlay Hint */}
                                                        <div className="absolute inset-0 bg-accent-primary/0 group-hover:bg-accent-primary/5 pointer-events-none transition-colors z-10 rounded-2xl" />

                                                        <div className="relative w-full p-6 flex items-center justify-center">
                                                            <div className="responsive-svg-container w-full">
                                                                {template.render(variant.defaults, activeBrand.colors.accent, variant.id)}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    {Object.keys(displayData).length === 0 && (
                        <div className="text-center py-20 text-text-secondary">
                            No templates found for {activeBrand.name}.
                        </div>
                    )}
                </div>
            </main>

            <style jsx global>{`
                .responsive-svg-container svg {
                    width: 100% !important;
                    height: auto !important;
                    max-height: 85vh;
                    display: block;
                    margin: 0 auto;
                    overflow: visible;
                    filter: drop-shadow(0 10px 15px rgba(0,0,0,0.1));
                }
                
                .responsive-svg-container foreignObject > div {
                    height: 100%;
                    width: 100%;
                }
            `}</style>
        </div>
    );
}

export default function GalleryPage() {
    return (
        <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
            <GalleryPageContent />
        </Suspense>
    );
}
