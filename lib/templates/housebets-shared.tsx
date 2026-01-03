import React from 'react';

export const font = "'Roobert', 'Inter', sans-serif";
export const width = 1080;
export const height = 1350;

export const theme = {
    deepBg: "#051011",
    cardBg: "#0E2325",
    cyanGlow: "#66F9F0",
    gold: "#F4C430",
};

export const HousebetsGradients = () => (
    <defs>
        <radialGradient id="gradRadial" cx="50%" cy="50%" r="70%" fx="50%" fy="50%">
            <stop offset="0%" stopColor="#0B3E42" />
            <stop offset="100%" stopColor="#020C0C" />
        </radialGradient>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F4C430" />
            <stop offset="50%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#F4C430" />
        </linearGradient>
        <filter id="glow">
            <feGaussianBlur stdDeviation="4.5" result="coloredBlur" />
            <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
            </feMerge>
        </filter>
    </defs>
);





