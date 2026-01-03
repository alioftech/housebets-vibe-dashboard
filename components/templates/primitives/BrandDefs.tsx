import React from 'react';
import { VISUAL_SYSTEM } from '@/lib/brand-data';

export const BrandDefs = () => {
    const { colors } = VISUAL_SYSTEM;

    return (
        <defs>
            {/* Gradients */}
            <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={colors.background.hex} />
                <stop offset="100%" stopColor="#EDE9FE" />
            </linearGradient>

            <linearGradient id="primaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={colors.primary.hex} />
                <stop offset="100%" stopColor={colors.secondary.hex} />
            </linearGradient>

            <linearGradient id="secondaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={colors.secondary.hex} />
                <stop offset="100%" stopColor={colors.accent.hex} />
            </linearGradient>

            <linearGradient id="deepGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={colors.darkBackground.hex} />
                <stop offset="100%" stopColor={colors.primary.hex} />
            </linearGradient>

            <linearGradient id="deepGradVertical" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={colors.darkBackground.hex} />
                <stop offset="100%" stopColor={colors.primary.hex} />
            </linearGradient>

            <radialGradient id="orbGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={colors.accent.hex} stopOpacity="0.4" />
                <stop offset="100%" stopColor={colors.darkBackground.hex} stopOpacity="0" />
            </radialGradient>

            <linearGradient id="pillarGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="50%" stopColor="#F3E8FF" />
                <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>

            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FDE68A" />
                <stop offset="50%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#B45309" />
            </linearGradient>

            {/* Filters */}
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="6" />
                <feOffset dx="4" dy="4" result="offsetblur" />
                <feComponentTransfer>
                    <feFuncA type="linear" slope="0.15" />
                </feComponentTransfer>
                <feMerge>
                    <feMergeNode />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>

            <filter id="glassShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="15" />
                <feOffset dx="0" dy="8" result="offsetblur" />
                <feComponentTransfer>
                    <feFuncA type="linear" slope="0.15" />
                </feComponentTransfer>
                <feMerge>
                    <feMergeNode />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>

            <filter id="dropShadowStrong" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="8" />
                <feOffset dx="0" dy="8" result="offsetblur" />
                <feComponentTransfer>
                    <feFuncA type="linear" slope="0.3" />
                </feComponentTransfer>
                <feMerge>
                    <feMergeNode />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>

            <filter id="glassBlur" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="20" result="blur" />
                <feColorMatrix in="blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />
            </filter>

            {/* Patterns */}
            <pattern id="lines" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="20" stroke={colors.tonal[300].hex} strokeWidth="1" opacity="0.5" />
            </pattern>

            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke={colors.tonal[300].hex} strokeWidth="1" />
            </pattern>

            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill={colors.tonal[600].hex} />
            </marker>
        </defs>
    );
};



