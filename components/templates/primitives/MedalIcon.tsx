import React from 'react';
import { IconProps } from '@/lib/icon-types';
import { VISUAL_SYSTEM } from '@/lib/brand-data';

// Extend IconProps to include standard brand color keys if we want?
// For now, keep it simple.

export const MedalIcon = ({ path, x, y, size = 40, color, strokeWidth = 2, fill = 'none', opacity = 1 }: IconProps) => {
    // Default to primary color if not specified
    const finalColor = color || VISUAL_SYSTEM.colors.primary.hex;

    return (
        <g transform={`translate(${x - size / 2}, ${y - size / 2})`} opacity={opacity}>
            <path
                d={path}
                fill={fill}
                stroke={finalColor}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                transform={`scale(${size / 24})`} // Scale Lucide's 24x24 to target size
            />
        </g>
    );
};



