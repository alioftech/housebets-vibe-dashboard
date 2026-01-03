import React from 'react';
import { TemplateDef } from '../template-types';
import { font, width, height, theme, HousebetsGradients } from './housebets-shared';

export const housebetsWins: TemplateDef = {
    id: 'housebets_wins',
    label: 'Casino Wins & Highlights',
    category: 'Casino Wins',
    brandId: ['housebets'],
    rendererType: 'svg',
    variants: [
        { id: '1', label: '1. Big Win (Radial)', fields: [
            { id: 'win', label: 'Win Amount', placeholder: '$23,400' },
            { id: 'game', label: 'Game Name', placeholder: 'Immersive Roulette' },
            { id: 'provider', label: 'Provider', placeholder: 'Evolution' },
            { id: 'user', label: 'User', placeholder: 'HiddenUser' },
        ], defaults: { win: '$23,400', game: 'Immersive Roulette', provider: 'Evolution', user: 'HiddenUser' } },
        { id: '2', label: '2. Multiplier Hit', fields: [
            { id: 'multi', label: 'Multiplier', placeholder: '5000x' },
            { id: 'game', label: 'Game', placeholder: 'Sugar Rush' },
            { id: 'user', label: 'User', placeholder: 'Winner123' },
        ], defaults: { multi: '5000x', game: 'SUGAR RUSH', user: 'Winner123' } },
        { id: '3', label: '3. Best Hitters', fields: [
            { id: 'title', label: 'Title', placeholder: 'TOP HITTER' },
            { id: 'user', label: 'User Name', placeholder: 'CryptoKing' },
            { id: 'profit', label: 'Total Profit', placeholder: '+$125,000' },
            { id: 'game', label: 'Top Game', placeholder: 'Wanted Dead or a Wild' },
        ], defaults: { title: 'TOP HITTER', user: 'CryptoKing', profit: '+$125,000', game: 'Wanted Dead or a Wild' } },
        { id: '4', label: '4. Crash/Moon', fields: [
            { id: 'multi', label: 'Multiplier', placeholder: '1337x' },
            { id: 'status', label: 'Status', placeholder: 'CRASHED @' },
            { id: 'user', label: 'Winner', placeholder: 'LuckyGuy' },
            { id: 'win', label: 'Win Amount', placeholder: '$13,370' },
        ], defaults: { multi: '1337x', status: 'CRASHED @', user: 'LuckyGuy', win: '$13,370' } },
        { id: '5', label: '5. Slot Battle', fields: [
            { id: 'game1', label: 'Game 1', placeholder: 'Sugar Rush' },
            { id: 'game2', label: 'Game 2', placeholder: 'Gates of Olympus' },
            { id: 'stat1', label: 'RTP', placeholder: '96.5%' },
            { id: 'stat2', label: 'Max Win', placeholder: '5,000x' },
        ], defaults: { game1: 'Sugar Rush', game2: 'Gates of Olympus', stat1: '96.5% RTP', stat2: '5,000x Max Win' } },
        { id: '6', label: '6. Jackpot Alert', fields: [
            { id: 'amount', label: 'Jackpot Amount', placeholder: '$1,240,500' },
            { id: 'type', label: 'Jackpot Type', placeholder: 'MEGA JACKPOT' },
            { id: 'status', label: 'Status', placeholder: 'MUST DROP SOON' },
        ], defaults: { amount: '$1,240,500', type: 'MEGA JACKPOT', status: 'MUST DROP SOON' } },
        { id: '7', label: '7. New Game Drop', fields: [
            { id: 'game', label: 'Game Name', placeholder: 'GATES OF OLYMPUS' },
            { id: 'provider', label: 'Provider', placeholder: 'PRAGMATIC PLAY' },
            { id: 'badge', label: 'Badge', placeholder: 'JUST ADDED' },
        ], defaults: { game: 'GATES OF OLYMPUS', provider: 'PRAGMATIC PLAY', badge: 'JUST ADDED' } },
    ],
    render: (v, accent, variantId) => {
         return (
            <svg data-svg-template={`housebets-wins-${variantId}`} width={width} height={height} viewBox={`0 0 ${width} ${height}`} xmlns="http://www.w3.org/2000/svg">
                <HousebetsGradients />
                <rect width={width} height={height} fill={variantId === '4' ? theme.deepBg : "url(#gradRadial)"} />
                {variantId === '4' && (
                    <defs>
                       <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
                           <path d="M 100 0 L 0 0 0 100" fill="none" stroke="#1A383B" strokeWidth="2"/>
                       </pattern>
                    </defs>
                )}
                {variantId === '4' && <rect width={width} height={height} fill="url(#grid)" />}

                {/* 1. Big Win */}
                {variantId === '1' && (
                    <>
                    <g opacity="0.4">
                        <circle cx="100" cy="100" r="40" fill={theme.gold} />
                        <circle cx="900" cy="200" r="50" fill={theme.gold} />
                        <circle cx="200" cy="1200" r="60" fill={theme.gold} />
                    </g>
                    <rect x="390" y="50" width="300" height="60" rx="30" fill="#000" />
                    <text x="540" y="92" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#fff" fontFamily={font}><tspan fill={theme.cyanGlow}>H</tspan>ousebets</text>
                    <text x="540" y="250" textAnchor="middle" fontSize="120" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="4" filter="url(#glow)">BIG WIN</text>
                    <text x="540" y="400" textAnchor="middle" fontSize="180" fontWeight="900" fill={theme.gold} fontFamily={font} letterSpacing="-4" filter="url(#glow)">{v.win}</text>
                    <rect x="290" y="550" width="500" height="700" rx="20" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="4" />
                    <rect x="310" y="570" width="460" height="500" rx="10" fill="#1A1A1A" />
                    <text x="540" y="800" textAnchor="middle" fontSize="60" fill="#333" fontFamily={font}>GAME IMG</text>
                    <rect x="292" y="1080" width="496" height="168" rx="0" fill={theme.cardBg} /> 
                    <text x="540" y="1150" textAnchor="middle" fontSize="50" fontWeight="900" fill="#fff" fontFamily={font} style={{textTransform: 'uppercase'}}>{v.game}</text>
                    <text x="540" y="1200" textAnchor="middle" fontSize="30" fill="#889" fontFamily={font}>{v.provider}</text>
                    </>
                )}

                {/* 2. Multiplier Hit */}
                {variantId === '2' && (
                    <>
                    <text x="540" y="400" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="10">MAX WIN</text>
                    <text x="540" y="700" textAnchor="middle" fontSize="250" fontWeight="900" fill="url(#goldGrad)" fontFamily={font} filter="url(#glow)">{v.multi}</text>
                    <rect x="340" y="850" width="400" height="80" rx="40" fill={theme.cardBg} />
                    <text x="540" y="905" textAnchor="middle" fontSize="40" fontWeight="bold" fill={theme.cyanGlow} fontFamily={font}>{v.game}</text>
                    <text x="540" y="1100" textAnchor="middle" fontSize="40" fill="#889" fontFamily={font}>Won by {v.user}</text>
                    </>
                )}

                {/* 3. Best Hitters */}
                {variantId === '3' && (
                    <>
                    <text x="540" y="120" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="4" style={{textTransform: 'uppercase'}}>{v.title}</text>
                    <circle cx="540" cy="400" r="150" fill={theme.cardBg} stroke={theme.gold} strokeWidth="8" />
                    <text x="540" y="440" textAnchor="middle" fontSize="80" fontWeight="bold" fill="#fff" fontFamily={font}>{v.user.substring(0,2).toUpperCase()}</text>
                    <text x="540" y="650" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font}>{v.user}</text>
                    <rect x="190" y="750" width="700" height="250" rx="30" fill="#1A383B" />
                    <text x="540" y="820" textAnchor="middle" fontSize="40" fill="#889" fontFamily={font}>TOTAL PROFIT</text>
                    <text x="540" y="920" textAnchor="middle" fontSize="100" fontWeight="900" fill="#00FF66" fontFamily={font} filter="url(#glow)">{v.profit}</text>
                    <text x="540" y="1100" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>Favorite Game: {v.game}</text>
                    </>
                )}

                {/* 4. Crash/Moon */}
                {variantId === '4' && (
                    <>
                    <path d="M 0 1200 Q 400 1100 600 600 T 1080 200" fill="none" stroke={theme.cyanGlow} strokeWidth="10" strokeLinecap="round" />
                    <path d="M 0 1200 Q 400 1100 600 600 T 1080 200 L 1080 1350 L 0 1350 Z" fill={theme.cyanGlow} opacity="0.1" />
                    <circle cx="800" cy="350" r="20" fill="#fff" />
                    <text x="800" y="300" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font}>{v.multi}</text>
                    <text x="800" y="220" textAnchor="middle" fontSize="40" fill="#FF4444" fontFamily={font} fontWeight="bold">{v.status}</text>
                    <rect x="140" y="900" width="800" height="200" rx="30" fill={theme.cardBg} stroke={theme.gold} strokeWidth="2" />
                    <text x="540" y="960" textAnchor="middle" fontSize="40" fill="#889" fontFamily={font}>BIGGEST WINNER</text>
                    <text x="540" y="1040" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font}>{v.user} won <tspan fill={theme.gold}>{v.win}</tspan></text>
                    </>
                )}

                {/* 5. Slot Battle */}
                {variantId === '5' && (
                    <>
                    <text x="540" y="120" textAnchor="middle" fontSize="70" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="4">SLOT BATTLE</text>
                    <g transform="translate(50, 200)">
                       <rect width="480" height="800" rx="20" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="2" />
                       <rect x="40" y="40" width="400" height="400" rx="10" fill="#000" opacity="0.5" />
                       <text x="240" y="250" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>GAME 1 IMG</text>
                       <text x="240" y="500" textAnchor="middle" fontSize="50" fontWeight="bold" fill="#fff" fontFamily={font}>{v.game1}</text>
                       <rect x="40" y="600" width="400" height="60" rx="10" fill="#1A383B" />
                       <text x="240" y="645" textAnchor="middle" fontSize="30" fill={theme.cyanGlow} fontFamily={font}>{v.stat1}</text>
                    </g>
                    <g transform="translate(550, 200)">
                       <rect width="480" height="800" rx="20" fill={theme.cardBg} stroke="#333" strokeWidth="2" />
                       <rect x="40" y="40" width="400" height="400" rx="10" fill="#000" opacity="0.5" />
                       <text x="240" y="250" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>GAME 2 IMG</text>
                       <text x="240" y="500" textAnchor="middle" fontSize="50" fontWeight="bold" fill="#fff" fontFamily={font}>{v.game2}</text>
                       <rect x="40" y="600" width="400" height="60" rx="10" fill="#1A383B" />
                       <text x="240" y="645" textAnchor="middle" fontSize="30" fill={theme.cyanGlow} fontFamily={font}>{v.stat2}</text>
                    </g>
                    <circle cx="540" cy="600" r="60" fill={theme.gold} stroke={theme.deepBg} strokeWidth="8" />
                    <text x="540" y="625" textAnchor="middle" fontSize="50" fontWeight="900" fill="#000" fontFamily={font}>VS</text>
                    <rect x="290" y="1150" width="500" height="100" rx="50" fill={theme.cyanGlow} />
                    <text x="540" y="1215" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#000" fontFamily={font}>VOTE NOW</text>
                    </>
                )}

                {/* 6. Jackpot Alert */}
                {variantId === '6' && (
                    <>
                    <g opacity="0.2">
                       <path d="M 540 675 L 0 0 L 1080 0 Z" fill={theme.gold} />
                       <path d="M 540 675 L 1080 1350 L 0 1350 Z" fill={theme.gold} />
                    </g>
                    <text x="540" y="250" textAnchor="middle" fontSize="100" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="4">JACKPOT ALERT</text>
                    <text x="540" y="400" textAnchor="middle" fontSize="50" fill={theme.cyanGlow} fontFamily={font} letterSpacing="2">{v.type}</text>
                    <text x="540" y="650" textAnchor="middle" fontSize="180" fontWeight="900" fill="url(#goldGrad)" fontFamily={font} filter="url(#glow)">{v.amount}</text>
                    <circle cx="540" cy="850" r="80" fill="#FF4444" />
                    <text x="540" y="890" textAnchor="middle" fontSize="60" fill="#fff">🔔</text>
                    <rect x="290" y="1000" width="500" height="80" rx="40" fill="#1A383B" />
                    <text x="540" y="1055" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#fff" fontFamily={font}>{v.status}</text>
                    <rect x="140" y="1150" width="800" height="120" rx="60" fill={theme.gold} />
                    <text x="540" y="1225" textAnchor="middle" fontSize="50" fontWeight="bold" fill="#000" fontFamily={font}>PLAY FOR THE DROP</text>
                    </>
                )}

                {/* 7. New Game Drop */}
                {variantId === '7' && (
                    <>
                    <rect x="50" y="200" width="980" height="800" rx="30" fill={theme.cardBg} stroke="#333" strokeWidth="2" />
                    <rect x="70" y="220" width="940" height="760" rx="20" fill="#000" opacity="0.5" />
                    <circle cx="540" cy="500" r="150" fill={theme.gold} opacity="0.2" />
                    <text x="540" y="600" textAnchor="middle" fontSize="80" fontWeight="bold" fill="#333" fontFamily={font}>ART</text>
                    <rect x="340" y="100" width="400" height="80" rx="40" fill={theme.cyanGlow} />
                    <text x="540" y="155" textAnchor="middle" fontSize="40" fontWeight="900" fill="#000" fontFamily={font} letterSpacing="2">{v.badge}</text>
                    <text x="540" y="1100" textAnchor="middle" fontSize="90" fontWeight="900" fill="#fff" fontFamily={font} style={{textTransform: 'uppercase'}}>{v.game}</text>
                    <rect x="390" y="1140" width="300" height="50" rx="25" fill="#1A383B" />
                    <text x="540" y="1175" textAnchor="middle" fontSize="30" fill="#fff" fontFamily={font}>{v.provider}</text>
                    <rect x="290" y="1230" width="500" height="90" rx="45" fill={theme.gold} />
                    <text x="540" y="1290" textAnchor="middle" fontSize="45" fontWeight="bold" fill="#000" fontFamily={font}>PLAY NOW</text>
                    </>
                )}
            </svg>
         );
    }
};





