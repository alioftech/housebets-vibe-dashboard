import React from 'react';
import { TemplateDef } from '../template-types';
import { font, theme, HousebetsGradients } from './housebets-shared';

const width = 1080;
const height = 1920; // Vertical Video Ratio

export const housebetsVertical: TemplateDef = {
    id: 'housebets_vertical',
    label: 'Vertical Video & Stories',
    category: 'Vertical',
    brandId: ['housebets'],
    rendererType: 'svg',
    variants: [
        { id: '1', label: '1. Story Big Win', fields: [
            { id: 'win', label: 'Win Amount', placeholder: '$50,000' },
            { id: 'game', label: 'Game', placeholder: 'Wanted Dead or a Wild' },
            { id: 'user', label: 'User', placeholder: 'LuckyGuy' },
        ], defaults: { win: '$50,000', game: 'Wanted Dead or a Wild', user: 'LuckyGuy' } },
        { id: '2', label: '2. This or That', fields: [
            { id: 'opt1', label: 'Option 1', placeholder: 'Slots' },
            { id: 'opt2', label: 'Option 2', placeholder: 'Live Casino' },
        ], defaults: { opt1: 'High Volatility', opt2: 'High RTP' } },
        { id: '3', label: '3. Q&A / Ask Me', fields: [
            { id: 'title', label: 'Question', placeholder: 'Ask me anything about crypto gambling' },
        ], defaults: { title: 'Ask me anything about crypto gambling' } },
        { id: '4', label: '4. Countdown', fields: [
            { id: 'event', label: 'Event Name', placeholder: 'Giveaway Stream' },
            { id: 'time', label: 'Time', placeholder: 'Starts in 1H' },
        ], defaults: { event: 'Giveaway Stream', time: 'Starts in 1H' } },
    ],
    render: (v, accent, variantId) => {
         return (
            <svg data-svg-template={`housebets-vertical-${variantId}`} width={width} height={height} viewBox={`0 0 ${width} ${height}`} xmlns="http://www.w3.org/2000/svg">
                <HousebetsGradients />
                <rect width={width} height={height} fill={theme.deepBg} />

                {/* 1. Story Big Win */}
                {variantId === '1' && (
                    <>
                    <rect width={width} height={height} fill="url(#gradRadial)" />
                    <text x="540" y="400" textAnchor="middle" fontSize="150" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="10" filter="url(#glow)">BIG WIN</text>
                    <text x="540" y="800" textAnchor="middle" fontSize="200" fontWeight="900" fill={theme.gold} fontFamily={font}>{v.win}</text>
                    <rect x="140" y="1000" width="800" height="400" rx="40" fill="#000" opacity="0.3" />
                    <text x="540" y="1200" textAnchor="middle" fontSize="60" fill="#fff" fontFamily={font}>{v.game}</text>
                    <text x="540" y="1300" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>Won by {v.user}</text>
                    <rect x="240" y="1600" width="600" height="120" rx="60" fill={theme.cyanGlow} />
                    <text x="540" y="1675" textAnchor="middle" fontSize="50" fontWeight="bold" fill="#000" fontFamily={font}>LINK IN BIO</text>
                    </>
                )}

                {/* 2. This or That */}
                {variantId === '2' && (
                    <>
                    <text x="540" y="200" textAnchor="middle" fontSize="100" fontWeight="900" fill="#fff" fontFamily={font}>THIS OR THAT</text>
                    
                    <rect x="0" y="400" width={width} height={600} fill={theme.cardBg} />
                    <text x="540" y="700" textAnchor="middle" fontSize="80" fontWeight="bold" fill={theme.cyanGlow} fontFamily={font}>{v.opt1}</text>
                    
                    <rect x="0" y="1000" width={width} height={600} fill="#1A383B" />
                    <text x="540" y="1300" textAnchor="middle" fontSize="80" fontWeight="bold" fill={theme.gold} fontFamily={font}>{v.opt2}</text>
                    
                    <circle cx="540" cy="1000" r="100" fill="#000" stroke="#fff" strokeWidth="10" />
                    <text x="540" y="1035" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font}>OR</text>
                    
                    <text x="540" y="1750" textAnchor="middle" fontSize="50" fill="#888" fontFamily={font}>TAP TO VOTE</text>
                    </>
                )}

                {/* 3. Q&A */}
                {variantId === '3' && (
                    <>
                    <rect width={width} height={height} fill="url(#gradRadial)" />
                    <text x="540" y="300" textAnchor="middle" fontSize="80" fontWeight="bold" fill="#fff" fontFamily={font}>Q&A TIME</text>
                    
                    <rect x="140" y="500" width="800" height="400" rx="40" fill="#fff" />
                    <foreignObject x="190" y="550" width="700" height="300">
                        <div  style={{color: '#000', fontSize: '50px', fontFamily: font, textAlign: 'center', fontWeight: 'bold'}}>{v.title}</div>
                    </foreignObject>
                    
                    <rect x="140" y="1000" width="800" height="200" rx="40" fill="rgba(255,255,255,0.2)" stroke="#fff" strokeWidth="4" strokeDasharray="20,20" />
                    <text x="540" y="1115" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>STICKER GOES HERE</text>
                    </>
                )}

                {/* 4. Countdown */}
                {variantId === '4' && (
                    <>
                    <rect width={width} height={height} fill="#000" />
                    <circle cx="540" cy="800" r="400" fill={theme.cyanGlow} opacity="0.2" filter="url(#glow)" />
                    
                    <text x="540" y="600" textAnchor="middle" fontSize="60" fill="#fff" fontFamily={font} letterSpacing="10">UP NEXT</text>
                    <text x="540" y="800" textAnchor="middle" fontSize="100" fontWeight="900" fill="#fff" fontFamily={font} style={{textTransform: 'uppercase'}}>{v.event}</text>
                    
                    <rect x="140" y="1200" width="800" height="300" rx="40" fill={theme.cardBg} stroke={theme.gold} strokeWidth="4" />
                    <text x="540" y="1370" textAnchor="middle" fontSize="80" fontWeight="bold" fill={theme.gold} fontFamily={font} className="animate-pulse">{v.time}</text>
                    </>
                )}
            </svg>
         );
    }
};





