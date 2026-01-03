import React from 'react';
import { TemplateDef } from '../template-types';
import { font, theme, HousebetsGradients } from './housebets-shared';

const width = 1080;
const height = 1080;

export const housebetsCorp: TemplateDef = {
    id: 'housebets_corp',
    label: 'Corporate & Events',
    category: 'Corporate',
    brandId: ['housebets'],
    rendererType: 'svg',
    variants: [
        { id: '1', label: '1. Hiring / Job Post', fields: [
            { id: 'role', label: 'Role', placeholder: 'COMMUNITY MANAGER' },
            { id: 'type', label: 'Type', placeholder: 'REMOTE • FULL TIME' },
            { id: 'salary', label: 'Salary', placeholder: '$60k - $80k + Tokens' },
        ], defaults: { role: 'COMMUNITY MANAGER', type: 'REMOTE • FULL TIME', salary: '$60k - $80k + Tokens' } },
        { id: '2', label: '2. Event / Booth', fields: [
            { id: 'event', label: 'Event Name', placeholder: 'TOKEN2049' },
            { id: 'loc', label: 'Location', placeholder: 'DUBAI' },
            { id: 'booth', label: 'Booth Info', placeholder: 'BOOTH #420' },
        ], defaults: { event: 'TOKEN2049', loc: 'DUBAI', booth: 'VISIT BOOTH #420' } },
        { id: '3', label: '3. Partnership', fields: [
            { id: 'p1', label: 'Partner', placeholder: 'Evolution Gaming' },
            { id: 'text', label: 'Text', placeholder: 'OFFICIAL PARTNER' },
        ], defaults: { p1: 'Evolution Gaming', text: 'OFFICIAL PARTNER' } },
        { id: '4', label: '4. System Status', fields: [
            { id: 'status', label: 'Status', placeholder: 'MAINTENANCE' },
            { id: 'time', label: 'Time', placeholder: 'BACK IN 2 HOURS' },
            { id: 'desc', label: 'Description', placeholder: 'Upgrading our servers...' },
        ], defaults: { status: 'MAINTENANCE', time: 'BACK IN 2 HOURS', desc: 'Upgrading servers for faster payouts.' } },
        { id: '5', label: '5. Merch Drop', fields: [
            { id: 'item', label: 'Item Name', placeholder: 'HBETS HOODIE' },
            { id: 'price', label: 'Price', placeholder: '$50 USD' },
            { id: 'drop', label: 'Drop Date', placeholder: 'DROPS FRIDAY' },
        ], defaults: { item: 'HBETS OG HOODIE', price: '$50 USD', drop: 'DROPS FRIDAY 12PM' } },
    ],
    render: (v, accent, variantId) => {
         return (
            <svg data-svg-template={`housebets-corp-${variantId}`} width={width} height={height} viewBox={`0 0 ${width} ${height}`} xmlns="http://www.w3.org/2000/svg">
                <HousebetsGradients />
                <rect width={width} height={height} fill={theme.deepBg} />

                {/* 1. Hiring */}
                {variantId === '1' && (
                    <>
                    <rect width={width} height={height} fill="url(#gradRadial)" />
                    <text x="540" y="250" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="4">WE ARE HIRING</text>
                    
                    <rect x="140" y="350" width="800" height="400" rx="40" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="2" />
                    <text x="540" y="550" textAnchor="middle" fontSize="80" fontWeight="900" fill={theme.cyanGlow} fontFamily={font} style={{textTransform: 'uppercase'}}>{v.role}</text>
                    <text x="540" y="650" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>{v.type}</text>
                    
                    <rect x="290" y="850" width="500" height="100" rx="50" fill={theme.gold} />
                    <text x="540" y="915" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#000" fontFamily={font}>{v.salary}</text>
                    
                    <text x="540" y="1050" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>APPLY: JOBS@HOUSEBETS.IO</text>
                    </>
                )}

                {/* 2. Event */}
                {variantId === '2' && (
                    <>
                    <rect width={width} height={height} fill="#000" />
                    <text x="540" y="400" textAnchor="middle" fontSize="150" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="10" opacity="0.1">EVENT</text>
                    <text x="540" y="500" textAnchor="middle" fontSize="120" fontWeight="900" fill="#fff" fontFamily={font} style={{textTransform: 'uppercase'}}>{v.event}</text>
                    
                    <text x="540" y="600" textAnchor="middle" fontSize="60" fontWeight="bold" fill={theme.gold} fontFamily={font} letterSpacing="4">{v.loc}</text>
                    
                    <rect x="140" y="800" width="800" height="150" rx="75" fill={theme.cyanGlow} />
                    <text x="540" y="895" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#000" fontFamily={font}>{v.booth}</text>
                    </>
                )}

                {/* 3. Partnership */}
                {variantId === '3' && (
                    <>
                    <text x="540" y="200" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="4">{v.text}</text>
                    
                    <circle cx="270" cy="540" r="150" fill={theme.gold} />
                    <text x="270" y="590" textAnchor="middle" fontSize="150" fontWeight="900" fill="#000">H</text>
                    
                    <text x="540" y="580" textAnchor="middle" fontSize="80" fontWeight="bold" fill="#555">X</text>
                    
                    <circle cx="810" cy="540" r="150" fill="#fff" />
                    <text x="810" y="590" textAnchor="middle" fontSize="100" fontWeight="bold" fill="#000">IMG</text>
                    
                    <text x="540" y="900" textAnchor="middle" fontSize="80" fontWeight="900" fill={theme.cyanGlow} fontFamily={font} style={{textTransform: 'uppercase'}}>{v.p1}</text>
                    </>
                )}

                {/* 4. System Status */}
                {variantId === '4' && (
                    <>
                    <rect width={width} height={height} fill="#1A1A1A" />
                    <path d="M 0 0 L 1080 0 L 1080 20 L 0 20 Z" fill={theme.gold} />
                    <path d="M 0 1060 L 1080 1060 L 1080 1080 L 0 1080 Z" fill={theme.gold} />
                    
                    <text x="540" y="400" textAnchor="middle" fontSize="150">⚙️</text>
                    <text x="540" y="600" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="4">{v.status}</text>
                    
                    <text x="540" y="750" textAnchor="middle" fontSize="50" fill="#888" fontFamily={font}>{v.desc}</text>
                    
                    <rect x="290" y="900" width="500" height="80" rx="40" fill="#333" />
                    <text x="540" y="955" textAnchor="middle" fontSize="40" fontWeight="bold" fill={theme.gold} fontFamily={font} className="animate-pulse">{v.time}</text>
                    </>
                )}

                {/* 5. Merch Drop */}
                {variantId === '5' && (
                    <>
                    <rect width={width} height={height} fill="#0E2325" />
                    <circle cx="540" cy="500" r="350" fill={theme.cyanGlow} opacity="0.2" filter="url(#glow)" />
                    
                    <text x="540" y="550" textAnchor="middle" fontSize="60" fill="#888">HOODIE MOCKUP</text>
                    
                    <text x="540" y="900" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font} style={{textTransform: 'uppercase'}}>{v.item}</text>
                    
                    <g transform="translate(140, 980)">
                        <text x="0" y="50" fontSize="50" fontWeight="bold" fill={theme.gold} fontFamily={font}>{v.price}</text>
                        <text x="800" y="50" textAnchor="end" fontSize="50" fontWeight="bold" fill={theme.cyanGlow} fontFamily={font}>{v.drop}</text>
                    </g>
                    </>
                )}
            </svg>
         );
    }
};





