import React from 'react';
import { VISUAL_SYSTEM } from '@/lib/brand-data';

const font = "var(--font-geist)";
const fontMono = "var(--font-geist-mono)";
const fontSerif = "var(--font-geist)";

type TextAlign = 'start' | 'middle' | 'end';

interface BrandTextProps {
    x: number;
    y: number;
    children: React.ReactNode;
    align?: TextAlign;
    color?: string;
    width?: number; // For wrapping (future)
    opacity?: number | string;
    className?: string; // escape hatch
}

export const BrandTitle = ({ x, y, children, align = 'middle', color, opacity = 1 }: BrandTextProps) => {
    const finalColor = color || VISUAL_SYSTEM.colors.primary.hex;
    return (
        <text
            x={x}
            y={y}
            textAnchor={align}
            fontSize="60"
            fontWeight="800"
            fill={finalColor}
            fontFamily={font}
            letterSpacing="-1"
            opacity={opacity}
        >
            {typeof children === 'string' ? children.toUpperCase() : children}
        </text>
    );
};

export const BrandSub = ({ x, y, children, align = 'middle', color, opacity = 1 }: BrandTextProps) => {
    const finalColor = color || VISUAL_SYSTEM.colors.secondary.hex;
    return (
        <text
            x={x}
            y={y}
            textAnchor={align}
            fontSize="32"
            fontWeight="600"
            fill={finalColor}
            fontFamily={font}
            letterSpacing="0.5"
            opacity={opacity}
        >
            {children}
        </text>
    );
};

export const BrandBody = ({ x, y, children, align = 'middle', color, opacity = 1, width }: BrandTextProps) => {
    const finalColor = color || VISUAL_SYSTEM.colors.tonal[700].hex;

    // If width is provided, we might want to use foreignObject for better wrapping, 
    // but for now keeping it simple as SVG text
    if (width) {
        return (
            <foreignObject x={align === 'middle' ? x - width / 2 : x} y={y} width={width} height={500}>
                <div style={{
                    fontFamily: 'var(--font-geist)',
                    fontSize: '24px',
                    color: finalColor,
                    textAlign: align === 'middle' ? 'center' : align === 'end' ? 'right' : 'left',
                    lineHeight: 1.5,
                    opacity: Number(opacity)
                }}>
                    {children}
                </div>
            </foreignObject>
        );
    }

    return (
        <text
            x={x}
            y={y}
            textAnchor={align}
            fontSize="24"
            fontWeight="400"
            fill={finalColor}
            fontFamily={font}
            opacity={opacity}
        >
            {children}
        </text>
    );
};

export const BrandMono = ({ x, y, children, align = 'middle', color, opacity = 1 }: BrandTextProps) => {
    const finalColor = color || VISUAL_SYSTEM.colors.tonal[600].hex;
    return (
        <text
            x={x}
            y={y}
            textAnchor={align}
            fontSize="20"
            fontWeight="500"
            fill={finalColor}
            fontFamily={fontMono}
            letterSpacing="1"
            opacity={opacity}
        >
            {children}
        </text>
    );
};

export const BrandQuote = ({ x, y, children, align = 'middle', color, width = 800 }: BrandTextProps) => {
    const finalColor = color || VISUAL_SYSTEM.colors.tonal[900].hex;
    return (
        <foreignObject x={align === 'middle' ? x - width / 2 : x} y={y} width={width} height={600}>
            <div style={{
                color: finalColor,
                fontSize: '48px',
                fontFamily: fontSerif,
                textAlign: 'center',
                lineHeight: '1.4',
                fontStyle: 'italic',
            }}>
                &ldquo;{children}&rdquo;
            </div>
        </foreignObject>
    );
}



