'use client';

import { CampaignAsset } from '@/lib/campaign-data-2026';
import { templates } from '@/lib/templates';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { Brand } from '@/lib/brands';

interface AssetCardProps {
    asset: CampaignAsset;
    activeBrand: Brand;
}

export function AssetCard({ asset, activeBrand }: AssetCardProps) {
    const template = templates.find(t => t.id === asset.templateId);
    const [showToast, setShowToast] = useState(false);
    
    if (!template) return null;

    // Safety fallback
    const accentColor = activeBrand?.colors?.accent || '#5B2D8C';

    const handleCopyToFigma = () => {
        const svg = document.querySelector(`[data-campaign-id="${asset.id}"] svg`) as SVGSVGElement;
        if (svg) {
            const svgData = new XMLSerializer().serializeToString(svg);
            navigator.clipboard.writeText(svgData).then(() => {
                setShowToast(true);
                setTimeout(() => setShowToast(false), 3000);
            });
        }
    };

    return (
        <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col h-full relative" style={{borderColor: '#E8E4ED'}}>
            {/* Visual Preview Container */}
            <div className="relative bg-[#FAFAFA] p-4" data-campaign-id={asset.id}>
                {/* SVG Container - Responsive */}
                <div className="w-full h-auto responsive-svg-container shadow-sm rounded-lg overflow-hidden">
                    {template.render(asset.data, accentColor, asset.variantId)}
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#1A1035]/90 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4 backdrop-blur-sm z-10">
                    <button 
                        onClick={handleCopyToFigma}
                        className="bg-[#5B2D8C] text-white w-48 py-3 rounded-xl font-bold text-sm shadow-xl hover:scale-105 transition-transform flex items-center justify-center gap-2 border border-white/10 hover:bg-[#7E3FAC]"
                    >
                        <Copy size={18} />
                        Copy to Figma
                    </button>
                </div>
            </div>

            {/* Footer with Type */}
            <div className="px-4 py-3 border-t border-gray-100 bg-white">
                <div className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                    {asset.type}
                </div>
            </div>

            {/* Toast Notification */}
            {showToast && (
                <div className="fixed bottom-8 right-8 bg-[#5B2D8C] text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-5 z-50">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <Check size={18} strokeWidth={3} />
                    </div>
                    <div>
                        <div className="font-bold text-sm">Copied to clipboard!</div>
                        <div className="text-xs text-white/80">Paste into Figma to use</div>
                    </div>
                </div>
            )}
            
            {/* Global Style for this component instance */}
            <style jsx global>{`
                .responsive-svg-container svg {
                    width: 100% !important;
                    height: auto !important;
                    display: block;
                }
                
                @keyframes slide-in-from-bottom-5 {
                    from {
                        transform: translateY(20px);
                        opacity: 0;
                    }
                    to {
                        transform: translateY(0);
                        opacity: 1;
                    }
                }
                
                .animate-in {
                    animation: slide-in-from-bottom-5 0.3s ease-out;
                }
            `}</style>
        </div>
    );
}