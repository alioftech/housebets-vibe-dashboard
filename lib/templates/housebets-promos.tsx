import React from 'react';
import { TemplateDef } from '../template-types';
import { font, width, height, theme, HousebetsGradients } from './housebets-shared';

export const housebetsPromos: TemplateDef = {
    id: 'housebets_promos',
    label: 'Promotions & Bonuses',
    category: 'Promotions',
    brandId: ['housebets'],
    rendererType: 'svg',
    variants: [
        { id: '1', label: '1. Promo Card', fields: [
            { id: 'status', label: 'Status Pill', placeholder: 'COMING SOON' },
            { id: 'title', label: 'Promo Title', placeholder: 'HBTS TOKEN AIRDROP' },
            { id: 'desc', label: 'Description', placeholder: 'Secure your future allocation...' },
            { id: 'btn', label: 'Button Text', placeholder: 'Learn more' },
        ], defaults: { status: 'COMING SOON', title: 'HBTS TOKEN AIRDROP', desc: 'Secure your future allocation by collecting keys today.', btn: 'Learn more' } },
        { id: '2', label: '2. Weekly Raffle', fields: [
            { id: 'prize', label: 'Prize Amount', placeholder: '$50,000' },
            { id: 'subtitle', label: 'Subtitle', placeholder: 'WEEKLY GIVEAWAY' },
            { id: 'ends', label: 'Ends In', placeholder: '24H 12M' },
        ], defaults: { prize: '$50,000', subtitle: 'WEEKLY GIVEAWAY', ends: '24H 12M' } },
        { id: '3', label: '3. VIP Level Up', fields: [
            { id: 'user', label: 'User', placeholder: 'HighRoller99' },
            { id: 'level', label: 'New Level', placeholder: 'DIAMOND' },
            { id: 'bonus', label: 'Bonus Unlocked', placeholder: '$5,000 BONUS' },
        ], defaults: { user: 'HighRoller99', level: 'DIAMOND', bonus: '$5,000 BONUS' } },
        { id: '4', label: '4. Affiliate Invite', fields: [
            { id: 'rate', label: 'Commission Rate', placeholder: '15%' },
            { id: 'code', label: 'Promo Code', placeholder: 'LUCKY15' },
            { id: 'title', label: 'Headline', placeholder: 'EARN CRYPTO' },
        ], defaults: { rate: '15%', code: 'LUCKY15', title: 'EARN CRYPTO' } },
        { id: '5', label: '5. Deposit Bonus', fields: [
            { id: 'offer', label: 'Offer', placeholder: '100% BONUS' },
            { id: 'limit', label: 'Up To', placeholder: 'UP TO 1 BTC' },
            { id: 'code', label: 'Bonus Code', placeholder: 'WELCOME100' },
        ], defaults: { offer: '100% BONUS', limit: 'UP TO 1 BTC', code: 'WELCOME100' } },
        { id: '6', label: '6. Provider Spotlight', fields: [
            { id: 'name', label: 'Provider Name', placeholder: 'Hacksaw Gaming' },
            { id: 'games', label: 'Top Games', placeholder: 'Wanted, Chaos Crew, Dork Unit' },
            { id: 'promo', label: 'Promo Text', placeholder: '2x Points this week' },
        ], defaults: { name: 'Hacksaw Gaming', games: 'Wanted, Chaos Crew, Dork Unit', promo: '2x Loyalty Points on all Hacksaw games this week!' } },
        { id: '7', label: '7. Rakeback Deal (New)', fields: [
            { id: 'percent', label: 'Percentage', placeholder: '10%' },
            { id: 'period', label: 'Period', placeholder: 'INSTANT' },
            { id: 'code', label: 'Code', placeholder: 'VIPBACK' },
        ], defaults: { percent: '10%', period: 'INSTANT', code: 'VIPBACK' } },
    ],
    render: (v, accent, variantId) => {
         return (
            <svg data-svg-template={`housebets-promos-${variantId}`} width={width} height={height} viewBox={`0 0 ${width} ${height}`} xmlns="http://www.w3.org/2000/svg">
                <HousebetsGradients />
                <rect width={width} height={height} fill={theme.deepBg} />

                {/* 1. Promo Card */}
                {variantId === '1' && (
                    <>
                    <rect x="80" y="200" width="920" height="800" rx="40" fill={theme.cardBg} stroke="#1F4E53" strokeWidth="4" />
                    <rect x="140" y="260" width="300" height="60" rx="30" fill="#1A383B" />
                    <text x="290" y="305" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#fff" fontFamily={font}>✨ {v.status}</text>
                    <text x="140" y="450" fontSize="70" fontWeight="bold" fill="#fff" fontFamily={font} style={{textTransform: 'uppercase'}}>{v.title.split(' ').slice(0,2).join(' ')}</text>
                    <text x="140" y="530" fontSize="70" fontWeight="bold" fill="#fff" fontFamily={font} style={{textTransform: 'uppercase'}}>{v.title.split(' ').slice(2).join(' ')}</text>
                    <foreignObject x="140" y="600" width="400" height="300">
                        <div  style={{color: '#9CA3AF', fontSize: '30px', fontFamily: 'Inter, sans-serif'}}>{v.desc}</div>
                    </foreignObject>
                    <rect x="600" y="400" width="350" height="350" rx="20" fill="url(#gradRadial)" /> 
                    <text x="775" y="580" textAnchor="middle" fontSize="40" fill={theme.cyanGlow}>3D IMG</text>
                    <rect x="140" y="850" width="350" height="100" rx="50" fill={theme.cyanGlow} filter="drop-shadow(0 0 10px rgba(100, 255, 255, 0.3))" />
                    <text x="315" y="915" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#0F172A" fontFamily={font}>{v.btn}</text>
                    </>
                )}

                {/* 2. Weekly Raffle */}
                {variantId === '2' && (
                    <>
                    <circle cx="540" cy="400" r="300" fill="url(#gradRadial)" opacity="0.6" />
                    <g opacity="0.5">
                       <rect x="100" y="100" width="20" height="50" fill={theme.gold} transform="rotate(45)" />
                       <rect x="900" y="200" width="20" height="50" fill={theme.cyanGlow} transform="rotate(-15)" />
                    </g>
                    <text x="540" y="200" textAnchor="middle" fontSize="40" fontWeight="bold" fill={theme.cyanGlow} fontFamily={font} letterSpacing="4">{v.subtitle}</text>
                    <rect x="140" y="250" width="800" height="500" rx="40" fill={theme.cardBg} stroke={theme.gold} strokeWidth="4" strokeDasharray="20,20" />
                    <text x="540" y="450" textAnchor="middle" fontSize="180" fontWeight="900" fill="url(#goldGrad)" fontFamily={font} filter="url(#glow)">{v.prize}</text>
                    <text x="540" y="600" textAnchor="middle" fontSize="50" fill="#fff" fontFamily={font}>CASH PRIZE</text>
                    <rect x="290" y="850" width="500" height="120" rx="60" fill="#000" />
                    <text x="540" y="925" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font} style={{fontVariantNumeric: 'tabular-nums'}}>ENDS IN: {v.ends}</text>
                    <rect x="240" y="1100" width="600" height="100" rx="50" fill={theme.cyanGlow} />
                    <text x="540" y="1165" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#000" fontFamily={font}>ENTER NOW</text>
                    </>
                )}

                {/* 3. VIP Level Up */}
                {variantId === '3' && (
                    <>
                    <circle cx="540" cy="500" r="400" fill="url(#gradRadial)" opacity="0.5" />
                    <path d="M 540 250 L 800 350 L 800 650 L 540 850 L 280 650 L 280 350 Z" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="8" />
                    <path d="M 540 350 L 650 500 L 540 700 L 430 500 Z" fill={theme.cyanGlow} />
                    <text x="540" y="600" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#000" fontFamily={font} opacity="0.5">VIP</text>
                    <text x="540" y="150" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="4">LEVEL UP!</text>
                    <text x="540" y="950" textAnchor="middle" fontSize="100" fontWeight="900" fill="#fff" fontFamily={font}>{v.level}</text>
                    <rect x="240" y="1020" width="600" height="120" rx="20" fill="#1A383B" stroke={theme.gold} />
                    <text x="540" y="1070" textAnchor="middle" fontSize="40" fill={theme.gold} fontFamily={font}>REWARD UNLOCKED</text>
                    <text x="540" y="1120" textAnchor="middle" fontSize="50" fontWeight="bold" fill="#fff" fontFamily={font}>{v.bonus}</text>
                    <text x="540" y="1250" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>Congratulations {v.user}</text>
                    </>
                )}

                {/* 4. Affiliate Invite */}
                {variantId === '4' && (
                    <>
                    <text x="540" y="150" textAnchor="middle" fontSize="100" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="2">{v.title}</text>
                    <text x="540" y="500" textAnchor="middle" fontSize="350" fontWeight="900" fill="url(#goldGrad)" fontFamily={font} filter="url(#glow)">{v.rate}</text>
                    <text x="540" y="650" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font}>LIFETIME COMMISSION</text>
                    <rect x="240" y="800" width="600" height="150" rx="20" fill="none" stroke={theme.cyanGlow} strokeWidth="6" strokeDasharray="20,20" />
                    <text x="540" y="860" textAnchor="middle" fontSize="30" fill="#888" fontFamily={font}>USE CODE</text>
                    <text x="540" y="920" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="4">{v.code}</text>
                    <g transform="translate(190, 1050)">
                       <circle cx="50" cy="50" r="40" fill="#333" />
                       <circle cx="200" cy="50" r="40" fill="#333" />
                       <circle cx="350" cy="50" r="40" fill="#333" />
                       <circle cx="500" cy="50" r="40" fill="#333" />
                       <circle cx="650" cy="50" r="40" fill="#333" />
                    </g>
                    <text x="540" y="1200" textAnchor="middle" fontSize="40" fill="#666" fontFamily={font}>INVITE FRIENDS & EARN</text>
                    </>
                )}

                {/* 5. Deposit Bonus */}
                {variantId === '5' && (
                    <>
                    <circle cx="100" cy="100" r="150" fill={theme.gold} opacity="0.1" />
                    <circle cx="900" cy="1200" r="200" fill={theme.gold} opacity="0.1" />
                    <text x="540" y="250" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="4">WELCOME OFFER</text>
                    <rect x="140" y="320" width="800" height="500" rx="40" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="4" />
                    <text x="540" y="520" textAnchor="middle" fontSize="160" fontWeight="900" fill="#fff" fontFamily={font}>{v.offer}</text>
                    <rect x="290" y="600" width="500" height="100" rx="50" fill={theme.cyanGlow} />
                    <text x="540" y="665" textAnchor="middle" fontSize="50" fontWeight="bold" fill="#000" fontFamily={font}>{v.limit}</text>
                    <rect x="140" y="900" width="800" height="200" rx="20" fill="none" stroke={theme.gold} strokeWidth="4" strokeDasharray="20,20" />
                    <text x="540" y="960" textAnchor="middle" fontSize="40" fill="#889" fontFamily={font}>USE BONUS CODE:</text>
                    <text x="540" y="1040" textAnchor="middle" fontSize="80" fontWeight="900" fill={theme.gold} fontFamily={font} letterSpacing="4">{v.code}</text>
                    <rect x="340" y="1200" width="400" height="80" rx="40" fill="#333" />
                    <text x="540" y="1255" textAnchor="middle" fontSize="30" fill="#fff" fontFamily={font}>FIRST DEPOSIT ONLY</text>
                    </>
                )}

                {/* 6. Provider Spotlight */}
                {variantId === '6' && (
                    <>
                    <rect x="240" y="150" width="600" height="200" rx="20" fill="#fff" />
                    <text x="540" y="265" textAnchor="middle" fontSize="50" fontWeight="bold" fill="#000" fontFamily={font}>{v.name}</text>
                    <text x="540" y="450" textAnchor="middle" fontSize="40" fill={theme.cyanGlow} fontFamily={font} letterSpacing="4">PROVIDER OF THE WEEK</text>
                    <g transform="translate(100, 550)">
                       <rect width="280" height="350" rx="20" fill={theme.cardBg} stroke="#333" strokeWidth="2" />
                       <circle cx="140" cy="175" r="50" fill="#333" />
                       <rect x="300" y="0" width="280" height="350" rx="20" fill={theme.cardBg} stroke="#333" strokeWidth="2" />
                       <circle cx="440" cy="175" r="50" fill="#333" />
                       <rect x="600" y="0" width="280" height="350" rx="20" fill={theme.cardBg} stroke="#333" strokeWidth="2" />
                       <circle cx="740" cy="175" r="50" fill="#333" />
                    </g>
                    <text x="540" y="980" textAnchor="middle" fontSize="35" fill="#888" fontFamily={font}>Featuring: {v.games}</text>
                    <rect x="140" y="1050" width="800" height="150" rx="30" fill="#1A383B" stroke={theme.gold} />
                    <text x="540" y="1110" textAnchor="middle" fontSize="30" fill={theme.gold} fontFamily={font}>SPECIAL PROMO</text>
                    <text x="540" y="1160" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#fff" fontFamily={font}>{v.promo}</text>
                    </>
                )}

                {/* 7. Rakeback Deal (New) */}
                {variantId === '7' && (
                    <>
                    <circle cx="540" cy="400" r="300" fill={theme.cardBg} />
                    <text x="540" y="350" textAnchor="middle" fontSize="200" fontWeight="900" fill={theme.cyanGlow} fontFamily={font} filter="url(#glow)">{v.percent}</text>
                    <text x="540" y="500" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font}>RAKEBACK</text>
                    <rect x="340" y="600" width="400" height="80" rx="40" fill={theme.gold} />
                    <text x="540" y="655" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#000" fontFamily={font}>{v.period}</text>
                    <g transform="translate(140, 800)">
                        <circle cx="100" cy="100" r="60" fill="#333" />
                        <circle cx="200" cy="100" r="60" fill="#333" />
                        <circle cx="150" cy="50" r="60" fill={theme.gold} />
                    </g>
                    <text x="540" y="1000" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>Claim your rewards anytime</text>
                    <rect x="290" y="1100" width="500" height="100" rx="50" fill="none" stroke={theme.cyanGlow} strokeWidth="4" />
                    <text x="540" y="1165" textAnchor="middle" fontSize="40" fill={theme.cyanGlow} fontFamily={font}>CODE: {v.code}</text>
                    </>
                )}
            </svg>
         );
    }
};





