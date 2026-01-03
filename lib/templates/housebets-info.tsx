import React from 'react';
import { TemplateDef } from '../template-types';
import { font, width, height, theme, HousebetsGradients } from './housebets-shared';

export const housebetsInfo: TemplateDef = {
    id: 'housebets_info',
    label: 'Info & Education',
    category: 'Info & Education',
    brandId: ['housebets'],
    rendererType: 'svg',
    variants: [
        { id: '1', label: '1. How to Deposit', fields: [
            { id: 'step1', label: 'Step 1', placeholder: 'Copy Wallet Address' },
            { id: 'step2', label: 'Step 2', placeholder: 'Send Crypto' },
            { id: 'step3', label: 'Step 3', placeholder: 'Start Playing' },
        ], defaults: { step1: 'Copy Wallet Address', step2: 'Send Any Crypto', step3: 'Start Playing Instantly' } },
        { id: '2', label: '2. Accepted Coins', fields: [
            { id: 'title', label: 'Title', placeholder: 'WE ACCEPT' },
            { id: 'coins', label: 'Coins Text', placeholder: 'BTC • ETH • SOL • USDT' },
        ], defaults: { title: 'WE ACCEPT', coins: 'BTC • ETH • SOL • USDT • DOGE' } },
        { id: '3', label: '3. Provably Fair', fields: [
            { id: 'title', label: 'Title', placeholder: 'PROVABLY FAIR' },
            { id: 'desc', label: 'Description', placeholder: 'Verify every bet on the blockchain.' },
        ], defaults: { title: 'PROVABLY FAIR', desc: '100% Verifiable Randomness. Check your bets on-chain.' } },
        { id: '4', label: '4. Roadmap', fields: [
            { id: 'q1', label: 'Q1', placeholder: 'Launch' },
            { id: 'q2', label: 'Q2', placeholder: 'Sportsbook' },
            { id: 'q3', label: 'Q3', placeholder: 'Mobile App' },
            { id: 'q4', label: 'Q4', placeholder: 'Token Airdrop' },
        ], defaults: { q1: 'Casino Launch', q2: 'Sportsbook Live', q3: 'iOS & Android App', q4: '$HBETS Token Airdrop' } },
        { id: '5', label: '5. VIP Tiers Pyramid', fields: [
            { id: 'bronze', label: 'Bronze', placeholder: 'Access to Chat' },
            { id: 'silver', label: 'Silver', placeholder: 'Weekly Rakeback' },
            { id: 'gold', label: 'Gold', placeholder: 'Personal Host' },
            { id: 'diamond', label: 'Diamond', placeholder: 'Luxury Gifts' },
        ], defaults: { bronze: 'Chat Access', silver: 'Weekly Rakeback', gold: 'Dedicated Host', diamond: 'Luxury Trips' } },
        { id: '6', label: '6. Understanding Odds', fields: [
            { id: 'decimal', label: 'Decimal', placeholder: '2.50' },
            { id: 'fraction', label: 'Fractional', placeholder: '3/2' },
            { id: 'money', label: 'American', placeholder: '+150' },
            { id: 'prob', label: 'Implied Prob.', placeholder: '40%' },
        ], defaults: { decimal: '2.50', fraction: '3/2', money: '+150', prob: '40% Probability' } },
        { id: '7', label: '7. Safety Tip', fields: [
            { id: 'title', label: 'Title', placeholder: 'SECURITY ALERT' },
            { id: 'tip', label: 'Tip', placeholder: 'Never share your seed phrase.' },
        ], defaults: { title: 'SECURITY ALERT', tip: 'Housebets Support will NEVER ask for your password or seed phrase.' } },
    ],
    render: (v, accent, variantId) => {
         return (
            <svg data-svg-template={`housebets-info-${variantId}`} width={width} height={height} viewBox={`0 0 ${width} ${height}`} xmlns="http://www.w3.org/2000/svg">
                <HousebetsGradients />
                <rect width={width} height={height} fill={theme.deepBg} />

                {/* 1. How to Deposit */}
                {variantId === '1' && (
                    <>
                    <text x="540" y="150" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="4">GET STARTED</text>
                    
                    <g transform="translate(140, 300)">
                        <circle cx="80" cy="80" r="50" fill={theme.gold} />
                        <text x="80" y="95" textAnchor="middle" fontSize="50" fontWeight="bold" fill="#000" fontFamily={font}>1</text>
                        <rect x="200" y="30" width="600" height="100" rx="20" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="2" />
                        <text x="500" y="95" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>{v.step1}</text>
                    </g>
                    <line x1="220" y1="480" x2="220" y2="530" stroke="#555" strokeWidth="4" strokeDasharray="10,10" />
                    
                    <g transform="translate(140, 550)">
                        <circle cx="80" cy="80" r="50" fill={theme.gold} />
                        <text x="80" y="95" textAnchor="middle" fontSize="50" fontWeight="bold" fill="#000" fontFamily={font}>2</text>
                        <rect x="200" y="30" width="600" height="100" rx="20" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="2" />
                        <text x="500" y="95" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>{v.step2}</text>
                    </g>
                    <line x1="220" y1="730" x2="220" y2="780" stroke="#555" strokeWidth="4" strokeDasharray="10,10" />

                    <g transform="translate(140, 800)">
                        <circle cx="80" cy="80" r="50" fill={theme.gold} />
                        <text x="80" y="95" textAnchor="middle" fontSize="50" fontWeight="bold" fill="#000" fontFamily={font}>3</text>
                        <rect x="200" y="30" width="600" height="100" rx="20" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="2" />
                        <text x="500" y="95" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>{v.step3}</text>
                    </g>
                    
                    <rect x="290" y="1100" width="500" height="100" rx="50" fill={theme.cyanGlow} />
                    <text x="540" y="1165" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#000" fontFamily={font}>JOIN NOW</text>
                    </>
                )}

                {/* 2. Accepted Coins */}
                {variantId === '2' && (
                    <>
                    <rect width={width} height={height} fill="url(#gradRadial)" />
                    <text x="540" y="300" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="4">{v.title}</text>
                    
                    <g transform="translate(140, 500)">
                        {/* Mock Logos */}
                        <circle cx="100" cy="100" r="80" fill="#F7931A" />
                        <text x="100" y="125" textAnchor="middle" fontSize="60" fill="#fff" fontWeight="bold" fontFamily="Arial">₿</text>
                        
                        <circle cx="300" cy="100" r="80" fill="#627EEA" />
                        <text x="300" y="125" textAnchor="middle" fontSize="60" fill="#fff" fontWeight="bold" fontFamily="Arial">Ξ</text>
                        
                        <circle cx="500" cy="100" r="80" fill="#14F195" />
                        <text x="500" y="125" textAnchor="middle" fontSize="60" fill="#000" fontWeight="bold" fontFamily="Arial">S</text>
                        
                        <circle cx="700" cy="100" r="80" fill="#26A17B" />
                        <text x="700" y="125" textAnchor="middle" fontSize="60" fill="#fff" fontWeight="bold" fontFamily="Arial">T</text>
                    </g>
                    
                    <text x="540" y="850" textAnchor="middle" fontSize="40" fill="#aaa" fontFamily={font}>AND 50+ ALTCOINS</text>
                    
                    <rect x="140" y="950" width="800" height="200" rx="20" fill="#1A383B" />
                    <text x="540" y="1060" textAnchor="middle" fontSize="40" fill={theme.cyanGlow} fontFamily={font}>INSTANT DEPOSITS & WITHDRAWALS</text>
                    </>
                )}

                {/* 3. Provably Fair */}
                {variantId === '3' && (
                    <>
                    <path d="M 540 200 L 800 350 L 800 650 L 540 800 L 280 650 L 280 350 Z" fill="none" stroke={theme.cyanGlow} strokeWidth="10" />
                    <text x="540" y="550" textAnchor="middle" fontSize="150" fill={theme.cyanGlow}>🛡️</text>
                    
                    <text x="540" y="900" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font}>{v.title}</text>
                    <text x="540" y="1000" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>{v.desc}</text>
                    
                    <g transform="translate(190, 1100)">
                        <text x="0" y="50" fontSize="30" fill={theme.gold} fontFamily="monospace">Client Seed</text>
                        <text x="350" y="50" fontSize="30" fill="#555" fontFamily="monospace">+</text>
                        <text x="400" y="50" fontSize="30" fill={theme.gold} fontFamily="monospace">Server Seed</text>
                        <text x="0" y="100" fontSize="30" fill="#fff" fontFamily="monospace">Hash: 8f4a...9c2b</text>
                    </g>
                    </>
                )}

                {/* 4. Roadmap */}
                {variantId === '4' && (
                    <>
                    <text x="540" y="150" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="4">ROADMAP</text>
                    
                    <line x1="540" y1="250" x2="540" y2="1100" stroke={theme.cyanGlow} strokeWidth="4" />
                    
                    <g transform="translate(0, 300)">
                        <circle cx="540" cy="0" r="20" fill={theme.gold} />
                        <text x="490" y="15" textAnchor="end" fontSize="50" fontWeight="bold" fill={theme.cyanGlow} fontFamily={font}>Q1</text>
                        <text x="590" y="15" textAnchor="start" fontSize="40" fill="#fff" fontFamily={font}>{v.q1}</text>
                    </g>
                    
                    <g transform="translate(0, 500)">
                        <circle cx="540" cy="0" r="20" fill={theme.gold} />
                        <text x="490" y="15" textAnchor="end" fontSize="50" fontWeight="bold" fill={theme.cyanGlow} fontFamily={font}>Q2</text>
                        <text x="590" y="15" textAnchor="start" fontSize="40" fill="#fff" fontFamily={font}>{v.q2}</text>
                    </g>
                    
                    <g transform="translate(0, 700)">
                        <circle cx="540" cy="0" r="20" fill={theme.gold} />
                        <text x="490" y="15" textAnchor="end" fontSize="50" fontWeight="bold" fill={theme.cyanGlow} fontFamily={font}>Q3</text>
                        <text x="590" y="15" textAnchor="start" fontSize="40" fill="#fff" fontFamily={font}>{v.q3}</text>
                    </g>
                    
                    <g transform="translate(0, 900)">
                        <circle cx="540" cy="0" r="20" fill="#555" />
                        <text x="490" y="15" textAnchor="end" fontSize="50" fontWeight="bold" fill="#888" fontFamily={font}>Q4</text>
                        <text x="590" y="15" textAnchor="start" fontSize="40" fill="#888" fontFamily={font}>{v.q4}</text>
                    </g>
                    </>
                )}

                {/* 5. VIP Tiers */}
                {variantId === '5' && (
                    <>
                    <text x="540" y="150" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="4">VIP BENEFITS</text>
                    
                    <g transform="translate(540, 350)">
                        {/* Triangle Pyramid */}
                        <path d="M 0 -100 L 400 600 L -400 600 Z" fill="#222" stroke={theme.gold} strokeWidth="4" />
                        
                        {/* Levels */}
                        <path d="M 0 -100 L 100 100 L -100 100 Z" fill={theme.cyanGlow} opacity="0.9" />
                        <text y="70" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#000" fontFamily={font}>{v.diamond}</text>
                        
                        <path d="M -100 100 L 100 100 L 200 300 L -200 300 Z" fill={theme.gold} opacity="0.8" />
                        <text y="250" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#000" fontFamily={font}>{v.gold}</text>
                        
                        <path d="M -200 300 L 200 300 L 300 450 L -300 450 Z" fill="#C0C0C0" opacity="0.7" />
                        <text y="400" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#000" fontFamily={font}>{v.silver}</text>
                        
                        <path d="M -300 450 L 300 450 L 400 600 L -400 600 Z" fill="#CD7F32" opacity="0.6" />
                        <text y="550" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#fff" fontFamily={font}>{v.bronze}</text>
                    </g>
                    <rect x="290" y="1100" width="500" height="100" rx="50" fill={theme.gold} />
                    <text x="540" y="1165" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#000" fontFamily={font}>LEVEL UP NOW</text>
                    </>
                )}

                {/* 6. Odds Explained */}
                {variantId === '6' && (
                    <>
                    <text x="540" y="150" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="4">UNDERSTANDING ODDS</text>
                    
                    <g transform="translate(140, 300)">
                        <rect width="350" height="250" rx="20" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="2" />
                        <text x="175" y="80" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>DECIMAL</text>
                        <text x="175" y="180" textAnchor="middle" fontSize="80" fontWeight="bold" fill="#fff" fontFamily={font}>{v.decimal}</text>
                    </g>
                    
                    <g transform="translate(590, 300)">
                        <rect width="350" height="250" rx="20" fill={theme.cardBg} stroke="#555" strokeWidth="2" />
                        <text x="175" y="80" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>FRACTION</text>
                        <text x="175" y="180" textAnchor="middle" fontSize="80" fontWeight="bold" fill="#fff" fontFamily={font}>{v.fraction}</text>
                    </g>
                    
                    <g transform="translate(365, 600)">
                         <rect width="350" height="250" rx="20" fill={theme.cardBg} stroke="#555" strokeWidth="2" />
                        <text x="175" y="80" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>AMERICAN</text>
                        <text x="175" y="180" textAnchor="middle" fontSize="80" fontWeight="bold" fill="#fff" fontFamily={font}>{v.money}</text>
                    </g>
                    
                    <text x="540" y="1000" textAnchor="middle" fontSize="60" fontWeight="bold" fill={theme.gold} fontFamily={font}>= {v.prob}</text>
                    </>
                )}

                {/* 7. Safety Tip */}
                {variantId === '7' && (
                    <>
                    <rect width={width} height={height} fill="#111" />
                    <circle cx="540" cy="400" r="150" fill="none" stroke="#FF4444" strokeWidth="10" />
                    <text x="540" y="450" textAnchor="middle" fontSize="150" fill="#FF4444">⚠️</text>
                    
                    <text x="540" y="700" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="4">{v.title}</text>
                    
                    <rect x="140" y="800" width="800" height="300" rx="20" fill="#300" stroke="#FF4444" strokeWidth="2" />
                    <foreignObject x="190" y="850" width="700" height="200">
                        <div  style={{color: '#fff', fontSize: '50px', fontFamily: font, textAlign: 'center', lineHeight: '1.4'}}>
                            {v.tip}
                        </div>
                    </foreignObject>
                    
                    <text x="540" y="1250" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>Stay Safe. Play Responsibly.</text>
                    </>
                )}
            </svg>
         );
    }
};





