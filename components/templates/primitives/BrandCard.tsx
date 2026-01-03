import React from 'react';
import { VISUAL_SYSTEM } from '@/lib/brand-data';

interface CardProps {
    x: number;
    y: number;
    width: number;
    height: number;
    fill?: string;
    stroke?: string;
    radius?: number;
    opacity?: number;
    className?: string;
}

export const GlassCard = ({ x, y, width, height, radius = 30, fill, stroke }: CardProps) => {
    return (
        <rect
            x={x}
            y={y}
            width={width}
            height={height}
            rx={radius}
            fill={fill || "rgba(255,255,255,0.7)"}
            stroke={stroke || VISUAL_SYSTEM.colors.tonal[200].hex}
            strokeWidth="2"
            filter="url(#glassShadow)"
        />
    );
};

export const SolidCard = ({ x, y, width, height, radius = 20, fill, stroke }: CardProps) => {
    return (
        <rect
            x={x}
            y={y}
            width={width}
            height={height}
            rx={radius}
            fill={fill || VISUAL_SYSTEM.colors.background.hex}
            stroke={stroke || VISUAL_SYSTEM.colors.tonal[200].hex}
            strokeWidth="2"
            filter="url(#shadow)"
        />
    );
};

export const OutlineCard = ({ x, y, width, height, radius = 20, stroke, opacity = 1 }: CardProps) => {
    return (
        <rect
            x={x}
            y={y}
            width={width}
            height={height}
            rx={radius}
            fill="none"
            stroke={stroke || VISUAL_SYSTEM.colors.primary.hex}
            strokeWidth="2"
            opacity={opacity}
        />
    );
};

export const BrandBackground = ({ type = 'light' }: { type?: 'light' | 'dark' | 'gradient' }) => {

    let fill = VISUAL_SYSTEM.colors.background.hex;
    if (type === 'dark') fill = VISUAL_SYSTEM.colors.darkBackground.hex;
    if (type === 'gradient') fill = "url(#bgGrad)";

    return (
        <>
            <rect width="100%" height="100%" fill={fill} />
            {type === 'gradient' && (
                <rect width="100%" height="100%" fill="url(#lines)" opacity="0.3" />
            )}
            {/* Decorative Circles for 'light' theme often seen in brand */}
            {type === 'light' && (
                <>
                    <circle cx="0" cy="0" r="400" fill={VISUAL_SYSTEM.colors.primary.hex} opacity="0.05" />
                    <circle cx="1080" cy="1080" r="300" fill={VISUAL_SYSTEM.colors.primary.hex} opacity="0.05" />
                </>
            )}
        </>
    );
};



