import React from 'react';
import { TemplateDef } from '../template-types';
import { font, width, height, theme, HousebetsGradients } from './housebets-shared';

export const housebetsCommunity: TemplateDef = {
    id: 'housebets_community',
    label: 'Community & Engagement',
    category: 'Community',
    brandId: ['housebets'],
    rendererType: 'svg',
    variants: [
        { id: '1', label: '1. YouTube Thumb (Split)', fields: [
            { id: 'headline', label: 'Headline', placeholder: 'HOW TO AVOID SCAMS' },
            { id: 'sub', label: 'Sub/Hook', placeholder: 'GETTING SCAMMED BY A CASINO' },
            { id: 'image', label: 'Right Image URL', type: 'image', placeholder: '/crown.png' },
        ], defaults: { headline: 'HOW TO AVOID', sub: 'GETTING SCAMMED BY A CASINO', image: '' } },
        { id: '2', label: '2. Leaderboard', fields: [
            { id: 'title', label: 'Title', placeholder: 'DAILY RACE' },
            { id: 'pool', label: 'Prize Pool', placeholder: '$100,000' },
            { id: 'p1', label: '1st Place', placeholder: 'User123' },
            { id: 'v1', label: '1st Prize', placeholder: '$50,000' },
            { id: 'p2', label: '2nd Place', placeholder: 'User456' },
            { id: 'v2', label: '2nd Prize', placeholder: '$25,000' },
            { id: 'p3', label: '3rd Place', placeholder: 'User789' },
            { id: 'v3', label: '3rd Prize', placeholder: '$10,000' },
        ], defaults: { title: 'DAILY RACE', pool: '$100,000 POOL', p1: 'WhaleKing', v1: '$50,000', p2: 'LuckyStrike', v2: '$25,000', p3: 'CryptoDegen', v3: '$10,000' } },
        { id: '3', label: '3. Product Update', fields: [
            { id: 'title', label: 'Title', placeholder: 'INSTANT WITHDRAWALS' },
            { id: 'version', label: 'Tag/Version', placeholder: 'NEW FEATURE' },
            { id: 'desc', label: 'Description', placeholder: 'Withdraw your crypto instantly.' },
            { id: 'feat1', label: 'Feature 1', placeholder: 'Zero Fees' },
            { id: 'feat2', label: 'Feature 2', placeholder: 'Lightning Network' },
            { id: 'feat3', label: 'Feature 3', placeholder: '24/7 Support' },
        ], defaults: { title: 'INSTANT WITHDRAWALS', version: 'NEW FEATURE', desc: 'Withdraw your winnings instantly to any wallet.', feat1: 'Zero Fees', feat2: 'Lightning Network', feat3: '24/7 Support' } },
        { id: '4', label: '4. Crypto Odds', fields: [
            { id: 'coin', label: 'Coin', placeholder: 'BITCOIN' },
            { id: 'price', label: 'Price', placeholder: '$98,000' },
            { id: 'change', label: 'Change', placeholder: '+5.4%' },
            { id: 'bet_up', label: 'Long Odds', placeholder: '1.85' },
            { id: 'bet_down', label: 'Short Odds', placeholder: '1.95' },
        ], defaults: { coin: 'BITCOIN', price: '$98,000', change: '+5.4%', bet_up: '1.85', bet_down: '1.95' } },
        { id: '5', label: '5. Streamer Battle', fields: [
            { id: 'p1', label: 'Player 1', placeholder: 'Train' },
            { id: 'p2', label: 'Player 2', placeholder: 'Roshtein' },
            { id: 'score1', label: 'Score 1', placeholder: '$50k' },
            { id: 'score2', label: 'Score 2', placeholder: '$42k' },
            { id: 'title', label: 'Event Name', placeholder: 'WAGER BATTLE' },
        ], defaults: { p1: 'Train', p2: 'Roshtein', score1: '$50k', score2: '$42k', title: 'WAGER BATTLE' } },
        { id: '6', label: '6. Mobile App', fields: [
            { id: 'title', label: 'Headline', placeholder: 'BET ON THE GO' },
            { id: 'sub', label: 'Subhead', placeholder: 'DOWNLOAD THE APP' },
            { id: 'feat1', label: 'Feature 1', placeholder: 'Fast Withdrawals' },
            { id: 'feat2', label: 'Feature 2', placeholder: 'Live Streaming' },
        ], defaults: { title: 'BET ON THE GO', sub: 'DOWNLOAD THE APP', feat1: 'Fast Withdrawals', feat2: 'Live Streaming' } },
        { id: '7', label: '7. Winners Feed', fields: [
            { id: 'u1', label: 'User 1', placeholder: 'Alice' }, { id: 'w1', label: 'Win 1', placeholder: '$12,400' }, { id: 'g1', label: 'Game 1', placeholder: 'Plinko' },
            { id: 'u2', label: 'User 2', placeholder: 'Bob' }, { id: 'w2', label: 'Win 2', placeholder: '$5,200' }, { id: 'g2', label: 'Game 2', placeholder: 'Blackjack' },
            { id: 'u3', label: 'User 3', placeholder: 'Charlie' }, { id: 'w3', label: 'Win 3', placeholder: '$8,900' }, { id: 'g3', label: 'Game 3', placeholder: 'Wanted' },
        ], defaults: { u1: 'Alice', w1: '$12,400', g1: 'Plinko', u2: 'Bob', w2: '$5,200', g2: 'Blackjack', u3: 'Charlie', w3: '$8,900', g3: 'Wanted' } },
        { id: '8', label: '8. Daily Challenge', fields: [
            { id: 'task', label: 'Task', placeholder: 'Hit 100x Multiplier' },
            { id: 'reward', label: 'Reward', placeholder: '$50 Free Bet' },
            { id: 'game', label: 'Target Game', placeholder: 'Any Slot' },
        ], defaults: { task: 'Hit a 100x Multiplier', reward: '$50 FREE BET', game: 'On any Pragmatic Play Slot' } },
        { id: '9', label: '9. X Spaces Event', fields: [
            { id: 'title', label: 'Title', placeholder: 'CRYPTO MARKETS LIVE' },
            { id: 'host', label: 'Host', placeholder: '@Ali' },
            { id: 'guest', label: 'Guest', placeholder: '@ElonMusk' },
            { id: 'time', label: 'Time', placeholder: 'Today 8PM EST' },
        ], defaults: { title: 'CRYPTO MARKETS LIVE', host: '@Ali', guest: '@ElonMusk', time: 'Today 8PM EST' } },
        { id: '10', label: '10. Year in Review / Wrapped', fields: [
            { id: 'year', label: 'Year', placeholder: '2025' },
            { id: 'wager', label: 'Total Wagered', placeholder: '$1,240,000' },
            { id: 'game', label: 'Top Game', placeholder: 'Plinko' },
            { id: 'win', label: 'Biggest Win', placeholder: '$50,000' },
            { id: 'style', label: 'Player Style', placeholder: 'DIAMOND HANDS' },
        ], defaults: { year: '2025', wager: '$1,240,000', game: 'Plinko', win: '$50,000', style: 'DIAMOND HANDS' } },
        { id: '11', label: '11. Telegram Bet Signal', fields: [
            { id: 'coin', label: 'Asset', placeholder: 'BTC/USD' },
            { id: 'direction', label: 'Direction', placeholder: 'LONG' },
            { id: 'entry', label: 'Entry', placeholder: '$98,500' },
            { id: 'tp', label: 'Target', placeholder: '$102,000' },
        ], defaults: { coin: 'BTC/USD', direction: 'LONG 🟢', entry: '$98,500', tp: '$102,000' } },
        { id: '12', label: '12. Telegram Airdrop Alert', fields: [
            { id: 'title', label: 'Title', placeholder: 'AIRDROP LIVE' },
            { id: 'amount', label: 'Amount', placeholder: '$500,000' },
            { id: 'cta', label: 'Action', placeholder: 'CHECK WALLET' },
        ], defaults: { title: 'AIRDROP LIVE', amount: '$500,000 POOL', cta: 'CHECK WALLET' } },
    ],
    render: (v, accent, variantId) => {
         return (
            <svg data-svg-template={`housebets-community-${variantId}`} width={width} height={height} viewBox={`0 0 ${width} ${height}`} xmlns="http://www.w3.org/2000/svg">
                <HousebetsGradients />
                <rect width={width} height={height} fill={theme.deepBg} />

                {/* 1. YouTube Thumb */}
                {variantId === '1' && (
                    <>
                    <rect x="0" y="0" width={width} height={height/2} fill={theme.deepBg} />
                    <text x="80" y="200" fontSize="110" fontWeight="900" fill="#fff" fontFamily={font} style={{textTransform: 'uppercase'}}>
                        {v.headline.split(' ').map((word, i) => <tspan x="80" dy={i===0?0:120} key={i}>{word}</tspan>)}
                    </text>
                    <text x="80" y="600" fontSize="70" fontWeight="bold" fill={theme.cyanGlow} fontFamily={font} style={{textTransform: 'uppercase'}}>{v.sub}</text>
                    <rect x="0" y={height/2} width={width} height={height/2} fill={theme.cardBg} />
                    {v.image ? (
                       <image href={v.image} x="100" y={height/2 + 50} width="880" height="600" preserveAspectRatio="xMidYMid contain" />
                    ) : (
                       <g transform={`translate(${width/2}, ${height * 0.75})`}>
                           <circle r="200" fill={theme.gold} />
                           <text y="20" textAnchor="middle" fontSize="50" fill="#000" fontWeight="bold">IMG</text>
                       </g>
                    )}
                    </>
                )}

                {/* 2. Leaderboard */}
                {variantId === '2' && (
                    <>
                    <text x="540" y="150" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="4" style={{textTransform: 'uppercase'}}>{v.title}</text>
                    <text x="540" y="240" textAnchor="middle" fontSize="50" fontWeight="bold" fill={theme.cyanGlow} fontFamily={font}>{v.pool}</text>
                    <g transform="translate(100, 350)">
                        <rect width="880" height="200" rx="30" fill="url(#goldGrad)" />
                        <text x="80" y="130" fontSize="100" fontWeight="900" fill="#000" fontFamily={font}>1</text>
                        <text x="200" y="115" fontSize="60" fontWeight="bold" fill="#000" fontFamily={font}>{v.p1}</text>
                        <text x="800" y="115" textAnchor="end" fontSize="60" fontWeight="900" fill="#000" fontFamily={font}>{v.v1}</text>
                    </g>
                    <g transform="translate(100, 600)">
                        <rect width="880" height="180" rx="30" fill={theme.cardBg} stroke="#555" strokeWidth="2" />
                        <text x="80" y="120" fontSize="80" fontWeight="900" fill="#C0C0C0" fontFamily={font}>2</text>
                        <text x="200" y="110" fontSize="50" fontWeight="bold" fill="#fff" fontFamily={font}>{v.p2}</text>
                        <text x="800" y="110" textAnchor="end" fontSize="50" fontWeight="bold" fill="#fff" fontFamily={font}>{v.v2}</text>
                    </g>
                    <g transform="translate(100, 820)">
                        <rect width="880" height="180" rx="30" fill={theme.cardBg} stroke="#CD7F32" strokeWidth="2" />
                        <text x="80" y="120" fontSize="80" fontWeight="900" fill="#CD7F32" fontFamily={font}>3</text>
                        <text x="200" y="110" fontSize="50" fontWeight="bold" fill="#fff" fontFamily={font}>{v.p3}</text>
                        <text x="800" y="110" textAnchor="end" fontSize="50" fontWeight="bold" fill="#fff" fontFamily={font}>{v.v3}</text>
                    </g>
                    <rect x="240" y="1150" width="600" height="100" rx="50" fill={theme.cyanGlow} />
                    <text x="540" y="1215" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#000" fontFamily={font}>JOIN THE RACE</text>
                    </>
                )}

                {/* 3. Product Update */}
                {variantId === '3' && (
                    <>
                    <rect x="340" y="100" width="400" height="60" rx="30" fill={theme.cyanGlow} />
                    <text x="540" y="142" textAnchor="middle" fontSize="35" fontWeight="900" fill="#000" fontFamily={font} letterSpacing="2">{v.version}</text>
                    <text x="540" y="250" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font} style={{textTransform: 'uppercase'}}>{v.title}</text>
                    <rect x="100" y="320" width="880" height="500" rx="20" fill={theme.cardBg} stroke="#333" strokeWidth="2" />
                    <rect x="120" y="340" width="840" height="460" rx="10" fill="url(#gradRadial)" />
                    <text x="540" y="580" textAnchor="middle" fontSize="50" fill="#888" fontFamily={font}>PRODUCT MOCKUP</text>
                    <text x="540" y="900" textAnchor="middle" fontSize="40" fill="#AAA" fontFamily={font} >{v.desc}</text>
                    <g transform="translate(140, 980)">
                        <circle cx="30" cy="20" r="15" fill={theme.cyanGlow} />
                        <text x="70" y="35" fontSize="40" fontWeight="bold" fill="#fff" fontFamily={font}>{v.feat1}</text>
                        <circle cx="30" cy="100" r="15" fill={theme.cyanGlow} />
                        <text x="70" y="115" fontSize="40" fontWeight="bold" fill="#fff" fontFamily={font}>{v.feat2}</text>
                        <circle cx="30" cy="180" r="15" fill={theme.cyanGlow} />
                        <text x="70" y="195" fontSize="40" fontWeight="bold" fill="#fff" fontFamily={font}>{v.feat3}</text>
                    </g>
                    </>
                )}

                {/* 4. Crypto Odds */}
                {variantId === '4' && (
                    <>
                    <circle cx="540" cy="250" r="100" fill="#F7931A" />
                    <text x="540" y="290" textAnchor="middle" fontSize="120" fontWeight="bold" fill="#fff" fontFamily={font}>₿</text>
                    <text x="540" y="450" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="4">{v.coin}</text>
                    <text x="540" y="600" textAnchor="middle" fontSize="140" fontWeight="900" fill="#fff" fontFamily={font}>{v.price}</text>
                    <rect x="440" y="660" width="200" height="60" rx="30" fill="rgba(0,255,100,0.2)" />
                    <text x="540" y="705" textAnchor="middle" fontSize="35" fontWeight="bold" fill="#00FF66" fontFamily={font}>{v.change}</text>
                    <g transform="translate(100, 900)">
                       <rect width="400" height="250" rx="30" fill="#1A383B" stroke={theme.cyanGlow} strokeWidth="2" />
                       <text x="200" y="80" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#00FF66" fontFamily={font}>LONG ▲</text>
                       <text x="200" y="180" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font}>{v.bet_up}</text>
                    </g>
                    <g transform="translate(580, 900)">
                       <rect width="400" height="250" rx="30" fill="#3B1A1A" stroke="#FF4444" strokeWidth="2" />
                       <text x="200" y="80" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#FF4444" fontFamily={font}>SHORT ▼</text>
                       <text x="200" y="180" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font}>{v.bet_down}</text>
                    </g>
                    </>
                )}

                {/* 5. Streamer Battle */}
                {variantId === '5' && (
                    <>
                    <rect x="0" y="0" width={width/2} height={height} fill="#0E2325" />
                    <rect x={width/2} y="0" width={width/2} height={height} fill="#152A2C" />
                    <rect x="340" y="50" width="400" height="80" rx="40" fill="#000" />
                    <text x="540" y="105" textAnchor="middle" fontSize="40" fontWeight="bold" fill={theme.gold} fontFamily={font} letterSpacing="4">{v.title}</text>
                    <circle cx="540" cy="675" r="80" fill="#fff" stroke={theme.deepBg} strokeWidth="10" />
                    <text x="540" y="705" textAnchor="middle" fontSize="80" fontWeight="900" fill="#000" fontFamily={font}>VS</text>
                    <g transform="translate(270, 400)">
                       <circle r="120" fill="#333" stroke={theme.cyanGlow} strokeWidth="4" />
                       <text y="20" textAnchor="middle" fontSize="80" fill="#fff" fontWeight="bold">{v.p1.substring(0,1)}</text>
                       <text y="200" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font}>{v.p1}</text>
                       <text y="300" textAnchor="middle" fontSize="70" fontWeight="900" fill={theme.cyanGlow} fontFamily={font}>{v.score1}</text>
                    </g>
                    <g transform="translate(810, 400)">
                       <circle r="120" fill="#333" stroke="#FF4444" strokeWidth="4" />
                       <text y="20" textAnchor="middle" fontSize="80" fill="#fff" fontWeight="bold">{v.p2.substring(0,1)}</text>
                       <text y="200" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font}>{v.p2}</text>
                       <text y="300" textAnchor="middle" fontSize="70" fontWeight="900" fill="#FF4444" fontFamily={font}>{v.score2}</text>
                    </g>
                    <rect x="100" y="1000" width="880" height="200" rx="20" fill="rgba(0,0,0,0.5)" />
                    <text x="540" y="1110" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>LIVE WAGER RACE</text>
                    <rect x="150" y="1140" width="780" height="20" rx="10" fill="#333" />
                    <rect x="150" y="1140" width="400" height="20" rx="10" fill={theme.cyanGlow} />
                    </>
                )}

                {/* 6. Mobile App */}
                {variantId === '6' && (
                    <>
                    <rect x="300" y="300" width="480" height="800" rx="40" fill="#000" stroke="#333" strokeWidth="10" />
                    <rect x="320" y="320" width="440" height="760" rx="30" fill={theme.cardBg} />
                    <rect x="340" y="350" width="400" height="200" rx="10" fill={theme.cyanGlow} opacity="0.2" />
                    <circle cx="540" cy="450" r="50" fill={theme.cyanGlow} />
                    <rect x="340" y="600" width="400" height="60" rx="10" fill="#333" />
                    <rect x="340" y="680" width="400" height="60" rx="10" fill="#333" />
                    <text x="540" y="150" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font}>{v.title}</text>
                    <text x="540" y="220" textAnchor="middle" fontSize="40" fill={theme.cyanGlow} fontFamily={font} letterSpacing="4">{v.sub}</text>
                    <g transform="translate(100, 500)">
                       <circle r="40" fill={theme.gold} />
                       <text x="60" y="15" fontSize="30" fontWeight="bold" fill="#fff" fontFamily={font}>{v.feat1}</text>
                    </g>
                    <g transform="translate(800, 700)">
                       <circle r="40" fill={theme.gold} />
                       <text x="-60" y="15" textAnchor="end" fontSize="30" fontWeight="bold" fill="#fff" fontFamily={font}>{v.feat2}</text>
                    </g>
                    <rect x="200" y="1180" width="300" height="90" rx="15" fill="#fff" />
                    <text x="350" y="1240" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#000" fontFamily={font}>App Store</text>
                    <rect x="580" y="1180" width="300" height="90" rx="15" fill="#fff" />
                    <text x="730" y="1240" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#000" fontFamily={font}>Google Play</text>
                    </>
                )}

                {/* 7. Winners Feed */}
                {variantId === '7' && (
                    <>
                    <text x="540" y="120" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="4">RECENT WINNERS</text>
                    <g transform="translate(100, 200)">
                       <rect width="880" height="250" rx="20" fill={theme.cardBg} stroke={theme.gold} strokeWidth="2" />
                       <circle cx="100" cy="125" r="60" fill="#333" />
                       <text x="100" y="145" textAnchor="middle" fontSize="40" fill="#fff">{v.u1.substring(0,1)}</text>
                       <text x="200" y="100" fontSize="40" fill="#888" fontFamily={font}>{v.u1} playing {v.g1}</text>
                       <text x="200" y="180" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font}>{v.w1}</text>
                       <text x="820" y="140" textAnchor="end" fontSize="30" fill={theme.gold} fontFamily={font}>JUST NOW</text>
                    </g>
                    <g transform="translate(100, 500)">
                       <rect width="880" height="250" rx="20" fill={theme.cardBg} stroke="#333" strokeWidth="2" />
                       <circle cx="100" cy="125" r="60" fill="#333" />
                       <text x="100" y="145" textAnchor="middle" fontSize="40" fill="#fff">{v.u2.substring(0,1)}</text>
                       <text x="200" y="100" fontSize="40" fill="#888" fontFamily={font}>{v.u2} playing {v.g2}</text>
                       <text x="200" y="180" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font}>{v.w2}</text>
                       <text x="820" y="140" textAnchor="end" fontSize="30" fill="#888" fontFamily={font}>5m AGO</text>
                    </g>
                    <g transform="translate(100, 800)">
                       <rect width="880" height="250" rx="20" fill={theme.cardBg} stroke="#333" strokeWidth="2" />
                       <circle cx="100" cy="125" r="60" fill="#333" />
                       <text x="100" y="145" textAnchor="middle" fontSize="40" fill="#fff">{v.u3.substring(0,1)}</text>
                       <text x="200" y="100" fontSize="40" fill="#888" fontFamily={font}>{v.u3} playing {v.g3}</text>
                       <text x="200" y="180" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font}>{v.w3}</text>
                       <text x="820" y="140" textAnchor="end" fontSize="30" fill="#888" fontFamily={font}>12m AGO</text>
                    </g>
                    <rect x="290" y="1150" width="500" height="80" rx="40" fill={theme.cyanGlow} />
                    <text x="540" y="1205" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#000" fontFamily={font}>PLAY NOW</text>
                    </>
                )}

                {/* 8. Daily Challenge */}
                {variantId === '8' && (
                    <>
                    <text x="540" y="150" textAnchor="middle" fontSize="60" fontWeight="bold" fill={theme.gold} fontFamily={font} letterSpacing="4">DAILY CHALLENGE</text>
                    <rect x="100" y="250" width="880" height="700" rx="40" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="6" strokeDasharray="20,20" />
                    <circle cx="540" cy="450" r="100" fill="#1A383B" stroke={theme.cyanGlow} strokeWidth="4" />
                    <text x="540" y="490" textAnchor="middle" fontSize="80" fill="#fff">🎯</text>
                    <text x="540" y="650" textAnchor="middle" fontSize="70" fontWeight="900" fill="#fff" fontFamily={font}>{v.task}</text>
                    <text x="540" y="750" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>{v.game}</text>
                    <g transform="translate(0, 850)">
                       <text x="540" y="0" textAnchor="middle" fontSize="30" fill={theme.gold} fontFamily={font}>REWARD</text>
                       <text x="540" y="80" textAnchor="middle" fontSize="100" fontWeight="900" fill="#fff" fontFamily={font} filter="url(#glow)">{v.reward}</text>
                    </g>
                    <rect x="290" y="1150" width="500" height="100" rx="50" fill={theme.gold} />
                    <text x="540" y="1215" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#000" fontFamily={font}>START CHALLENGE</text>
                    </>
                )}

                {/* 9. X Spaces Event */}
                {variantId === '9' && (
                    <>
                    <rect width={width} height={height} fill={theme.deepBg} />
                    
                    {/* Twitter/X Logo BG */}
                    <text x="540" y="700" textAnchor="middle" fontSize="1000" fill="#111" opacity="0.5" fontFamily="Arial">X</text>
                    
                    {/* Live Waveform */}
                    <g transform="translate(0, 500)">
                        <path d="M 0 100 Q 200 0 400 100 T 800 100 T 1080 100" stroke={theme.cyanGlow} strokeWidth="4" fill="none" opacity="0.5" />
                        <path d="M 0 120 Q 200 20 400 120 T 800 120 T 1080 120" stroke={theme.cyanGlow} strokeWidth="8" fill="none" />
                        <path d="M 0 140 Q 200 40 400 140 T 800 140 T 1080 140" stroke={theme.cyanGlow} strokeWidth="4" fill="none" opacity="0.5" />
                    </g>
                    
                    {/* Avatars */}
                    <g transform="translate(240, 400)">
                        <circle r="150" fill={theme.cardBg} stroke={theme.gold} strokeWidth="8" />
                        <text y="20" textAnchor="middle" fontSize="80" fill="#fff" fontWeight="bold">{v.host.substring(1,2).toUpperCase()}</text>
                        <rect x="-100" y="120" width="200" height="50" rx="25" fill={theme.gold} />
                        <text y="155" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#000" fontFamily={font}>HOST</text>
                    </g>
                    
                    <g transform="translate(840, 400)">
                        <circle r="150" fill={theme.cardBg} stroke="#fff" strokeWidth="8" />
                        <text y="20" textAnchor="middle" fontSize="80" fill="#fff" fontWeight="bold">{v.guest.substring(1,2).toUpperCase()}</text>
                    </g>
                    
                    {/* Text Info */}
                    <text x="540" y="200" textAnchor="middle" fontSize="60" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="4">SPACES LIVE</text>
                    
                    <text x="540" y="850" textAnchor="middle" fontSize="80" fontWeight="bold" fill="#fff" fontFamily={font}>{v.title}</text>
                    
                    <text x="540" y="1000" textAnchor="middle" fontSize="50" fill="#888" fontFamily={font}>with {v.host} & {v.guest}</text>
                    
                    <rect x="290" y="1150" width="500" height="100" rx="50" fill="#fff" />
                    <text x="540" y="1215" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#000" fontFamily={font}>{v.time}</text>
                    </>
                )}

                {/* 10. Year in Review / Wrapped */}
                {variantId === '10' && (
                    <>
                    <rect width={width} height={height} fill="url(#gradRadial)" />
                    <text x="540" y="150" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="4">YOUR YEAR IN REVIEW</text>
                    <text x="540" y="240" textAnchor="middle" fontSize="120" fontWeight="900" fill={theme.cyanGlow} fontFamily={font}>{v.year}</text>
                    
                    <g transform="translate(140, 400)">
                        <rect width="800" height="200" rx="20" fill={theme.cardBg} />
                        <text x="400" y="60" textAnchor="middle" fontSize="35" fill="#888" fontFamily={font}>TOTAL WAGERED</text>
                        <text x="400" y="150" textAnchor="middle" fontSize="80" fontWeight="bold" fill="#fff" fontFamily={font}>{v.wager}</text>
                    </g>
                    
                    <g transform="translate(140, 650)">
                        <rect width="380" height="300" rx="20" fill={theme.cardBg} />
                        <text x="190" y="60" textAnchor="middle" fontSize="30" fill="#888" fontFamily={font}>TOP GAME</text>
                        <text x="190" y="150" textAnchor="middle" fontSize="50" fontWeight="bold" fill={theme.gold} fontFamily={font}>{v.game}</text>
                        
                        <rect x="420" width="380" height="300" rx="20" fill={theme.cardBg} />
                        <text x="610" y="60" textAnchor="middle" fontSize="30" fill="#888" fontFamily={font}>BIGGEST WIN</text>
                        <text x="610" y="150" textAnchor="middle" fontSize="50" fontWeight="bold" fill="#00FF66" fontFamily={font}>{v.win}</text>
                    </g>
                    
                    <text x="540" y="1100" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>PLAYER STYLE</text>
                    <text x="540" y="1200" textAnchor="middle" fontSize="90" fontWeight="900" fill={theme.cyanGlow} fontFamily={font} filter="url(#glow)">{v.style}</text>
                    </>
                )}
                {/* 11. Telegram Bet Signal */}
                {variantId === '11' && (
                    <>
                    <rect width={width} height={height} fill="#131518" />
                    <text x="540" y="200" textAnchor="middle" fontSize="100" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="4">OFFICIAL SIGNAL</text>
                    
                    <g transform="translate(140, 350)">
                        <rect width="800" height="600" rx="40" fill="#1E2329" stroke="#00FF66" strokeWidth="4" />
                        
                        <text x="400" y="150" textAnchor="middle" fontSize="120" fontWeight="bold" fill="#fff" fontFamily={font}>{v.coin}</text>
                        
                        <rect x="250" y="220" width="300" height="100" rx="20" fill="rgba(0, 255, 100, 0.2)" />
                        <text x="400" y="290" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#00FF66" fontFamily={font}>{v.direction}</text>
                        
                        <text x="200" y="450" fontSize="50" fill="#888" fontFamily={font}>ENTRY:</text>
                        <text x="600" y="450" textAnchor="end" fontSize="50" fontWeight="bold" fill="#fff" fontFamily={font}>{v.entry}</text>
                        
                        <text x="200" y="550" fontSize="50" fill="#888" fontFamily={font}>TARGET:</text>
                        <text x="600" y="550" textAnchor="end" fontSize="50" fontWeight="bold" fill={theme.gold} fontFamily={font}>{v.tp}</text>
                    </g>
                    
                    <text x="540" y="1150" textAnchor="middle" fontSize="40" fill="#666" fontFamily={font}>Not financial advice. DYOR.</text>
                    </>
                )}

                {/* 12. Telegram Airdrop Alert */}
                {variantId === '12' && (
                    <>
                    <rect width={width} height={height} fill="url(#gradRadial)" />
                    <circle cx="540" cy="500" r="300" fill={theme.cyanGlow} opacity="0.2" filter="url(#glow)" />
                    
                    <text x="540" y="400" textAnchor="middle" fontSize="200" fill="#fff">🪂</text>
                    <text x="540" y="650" textAnchor="middle" fontSize="120" fontWeight="900" fill="#fff" fontFamily={font} style={{textTransform:'uppercase'}}>{v.title}</text>
                    
                    <rect x="190" y="750" width="700" height="150" rx="75" fill={theme.cardBg} stroke={theme.gold} strokeWidth="4" />
                    <text x="540" y="850" textAnchor="middle" fontSize="80" fontWeight="bold" fill={theme.gold} fontFamily={font}>{v.amount}</text>
                    
                    <rect x="290" y="1050" width="500" height="120" rx="60" fill={theme.cyanGlow} />
                    <text x="540" y="1125" textAnchor="middle" fontSize="50" fontWeight="bold" fill="#000" fontFamily={font}>{v.cta}</text>
                    </>
                )}
            </svg>
         );
    }
};





