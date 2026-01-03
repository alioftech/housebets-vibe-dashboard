import React from 'react';
import { TemplateDef } from '../template-types';
import { font, theme, HousebetsGradients } from './housebets-shared';

const width = 1920;
const height = 1080; // 16:9 Landscape

export const housebetsStream: TemplateDef = {
    id: 'housebets_stream',
    label: 'Stream Assets (OBS)',
    category: 'Stream Assets',
    brandId: ['housebets'],
    rendererType: 'svg',
    variants: [
        { id: '1', label: '1. Starting Soon', fields: [
            { id: 'title', label: 'Title', placeholder: 'STREAM STARTING SOON' },
            { id: 'sub', label: 'Subtitle', placeholder: 'High Stakes & Big Wins' },
            { id: 'social', label: 'Social', placeholder: '@Housebets_io' },
        ], defaults: { title: 'STREAM STARTING SOON', sub: 'Hunting the 10,000x | Giveaways every 30m', social: '@Housebets_io' } },
        { id: '2', label: '2. Be Right Back', fields: [
            { id: 'title', label: 'Title', placeholder: 'BE RIGHT BACK' },
            { id: 'text', label: 'Text', placeholder: 'Don\'t go anywhere...' },
        ], defaults: { title: 'BE RIGHT BACK', text: 'Refilling the balance... Stick around!' } },
        { id: '3', label: '3. Stream Schedule', fields: [
            { id: 'title', label: 'Title', placeholder: 'WEEKLY SCHEDULE' },
            { id: 'd1', label: 'Day 1', placeholder: 'MON 8PM' },
            { id: 'e1', label: 'Event 1', placeholder: 'Bonus Hunt' },
            { id: 'd2', label: 'Day 2', placeholder: 'WED 8PM' },
            { id: 'e2', label: 'Event 2', placeholder: 'Blackjack' },
            { id: 'd3', label: 'Day 3', placeholder: 'FRI 9PM' },
            { id: 'e3', label: 'Event 3', placeholder: 'Community Games' },
        ], defaults: { title: 'WEEKLY SCHEDULE', d1: 'MON 8PM', e1: 'Bonus Hunt', d2: 'WED 8PM', e2: 'High Stakes Blackjack', d3: 'FRI 9PM', e3: 'Community Giveaways' } },
        { id: '4', label: '4. Big Win Overlay (Lower Third)', fields: [
            { id: 'user', label: 'User', placeholder: 'Winner123' },
            { id: 'win', label: 'Win', placeholder: '$50,000' },
            { id: 'game', label: 'Game', placeholder: 'Gates of Olympus' },
        ], defaults: { user: 'Winner123', win: '$50,000', game: 'Gates of Olympus' } },
    ],
    render: (v, accent, variantId) => {
         return (
            <svg data-svg-template={`housebets-stream-${variantId}`} width={width} height={height} viewBox={`0 0 ${width} ${height}`} xmlns="http://www.w3.org/2000/svg">
                <HousebetsGradients />
                <rect width={width} height={height} fill={theme.deepBg} />

                {/* 1. Starting Soon */}
                {variantId === '1' && (
                    <>
                    <rect width={width} height={height} fill="url(#gradRadial)" />
                    <text x="960" y="450" textAnchor="middle" fontSize="150" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="10" filter="url(#glow)">STARTING SOON</text>
                    <text x="960" y="600" textAnchor="middle" fontSize="60" fill={theme.cyanGlow} fontFamily={font} letterSpacing="4">{v.sub}</text>
                    <rect x="760" y="800" width="400" height="100" rx="50" fill="#000" />
                    <text x="960" y="865" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#fff" fontFamily={font}>{v.social}</text>
                    
                    {/* Loading Animation Elements */}
                    <circle cx="960" cy="200" r="80" fill={theme.gold} className="animate-pulse" />
                    </>
                )}

                {/* 2. Be Right Back */}
                {variantId === '2' && (
                    <>
                    <rect width={width} height={height} fill="#051011" />
                    <pattern id="diagonalHatch" width="40" height="40" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                        <line x1="0" y1="0" x2="0" y2="40" style={{stroke:theme.cardBg, strokeWidth:10}} />
                    </pattern>
                    <rect width={width} height={height} fill="url(#diagonalHatch)" />
                    
                    <rect x="460" y="290" width="1000" height="500" rx="40" fill={theme.deepBg} stroke={theme.gold} strokeWidth="10" />
                    <text x="960" y="550" textAnchor="middle" fontSize="120" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="4">{v.title}</text>
                    <text x="960" y="700" textAnchor="middle" fontSize="50" fill="#888" fontFamily={font}>{v.text}</text>
                    </>
                )}

                {/* 3. Schedule */}
                {variantId === '3' && (
                    <>
                    <rect x="100" y="100" width="1720" height="880" rx="40" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="4" />
                    <text x="960" y="250" textAnchor="middle" fontSize="100" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="4">{v.title}</text>
                    
                    <g transform="translate(260, 400)">
                        {/* Day 1 */}
                        <rect width="400" height="400" rx="20" fill="#1A383B" />
                        <text x="200" y="150" textAnchor="middle" fontSize="50" fontWeight="bold" fill={theme.gold} fontFamily={font}>{v.d1}</text>
                        <text x="200" y="250" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>{v.e1}</text>
                        
                        {/* Day 2 */}
                        <rect x="500" width="400" height="400" rx="20" fill="#1A383B" />
                        <text x="700" y="150" textAnchor="middle" fontSize="50" fontWeight="bold" fill={theme.gold} fontFamily={font}>{v.d2}</text>
                        <text x="700" y="250" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>{v.e2}</text>
                        
                        {/* Day 3 */}
                        <rect x="1000" width="400" height="400" rx="20" fill="#1A383B" />
                        <text x="1200" y="150" textAnchor="middle" fontSize="50" fontWeight="bold" fill={theme.gold} fontFamily={font}>{v.d3}</text>
                        <text x="1200" y="250" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>{v.e3}</text>
                    </g>
                    </>
                )}

                {/* 4. Big Win Overlay */}
                {variantId === '4' && (
                    <>
                    <rect width={width} height={height} fill="none" /> {/* Transparent BG */}
                    
                    <g transform="translate(100, 800)">
                        <rect width="800" height="200" rx="20" fill={theme.deepBg} stroke={theme.gold} strokeWidth="4" />
                        
                        <text x="50" y="80" fontSize="40" fill="#888" fontFamily={font} fontWeight="bold">LATEST BIG WIN</text>
                        <text x="50" y="160" fontSize="70" fontWeight="900" fill="#fff" fontFamily={font}>{v.win}</text>
                        
                        <line x1="450" y1="20" x2="450" y2="180" stroke="#333" strokeWidth="2" />
                        
                        <text x="480" y="90" fontSize="40" fill={theme.cyanGlow} fontFamily={font}>{v.user}</text>
                        <text x="480" y="150" fontSize="40" fill="#fff" fontFamily={font}>{v.game}</text>
                    </g>
                    </>
                )}
            </svg>
         );
    }
};





