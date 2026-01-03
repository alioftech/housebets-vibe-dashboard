import React from 'react';
import { TemplateDef } from '../template-types';
import { font, width, height, theme, HousebetsGradients } from './housebets-shared';

export const housebetsFun: TemplateDef = {
    id: 'housebets_fun',
    label: 'Fun & Memes',
    category: 'Fun & Memes',
    brandId: ['housebets'],
    rendererType: 'svg',
    variants: [
        { id: '1', label: '1. Degen Bingo', fields: [
            { id: 'title', label: 'Title', placeholder: 'DEGEN BINGO' },
            { id: 'b1', label: 'Box 1', placeholder: 'Rekt by Fees' }, { id: 'b2', label: 'Box 2', placeholder: 'Missed Bonus' }, { id: 'b3', label: 'Box 3', placeholder: '1000x Win' },
            { id: 'b4', label: 'Box 4', placeholder: 'Up all night' }, { id: 'b5', label: 'Box 5', placeholder: 'FREE SPACE' }, { id: 'b6', label: 'Box 6', placeholder: 'Liquidated' },
            { id: 'b7', label: 'Box 7', placeholder: 'Rug Pull' }, { id: 'b8', label: 'Box 8', placeholder: 'Bought Top' }, { id: 'b9', label: 'Box 9', placeholder: 'WAGMI' },
        ], defaults: { title: 'DEGEN BINGO', b1: 'Rekt by Fees', b2: 'Missed Bonus', b3: '1000x Win', b4: 'Up all night', b5: 'FREE SPACE', b6: 'Liquidated', b7: 'Rug Pull', b8: 'Bought Top', b9: 'WAGMI' } },
        { id: '2', label: '2. Tier List', fields: [
            { id: 's', label: 'S Tier', placeholder: 'Gates of Olympus' },
            { id: 'a', label: 'A Tier', placeholder: 'Sweet Bonanza' },
            { id: 'b', label: 'B Tier', placeholder: 'Wanted Dead or a Wild' },
            { id: 'c', label: 'C Tier', placeholder: 'Plinko' },
            { id: 'd', label: 'D Tier', placeholder: 'Dice' },
        ], defaults: { s: 'Gates of Olympus', a: 'Sweet Bonanza', b: 'Wanted Dead or a Wild', c: 'Plinko', d: 'Dice' } },
        { id: '3', label: '3. Trading Card', fields: [
            { id: 'name', label: 'Name', placeholder: 'THE WHALE' },
            { id: 'luck', label: 'Luck Stat', placeholder: '99' },
            { id: 'skill', label: 'Skill Stat', placeholder: '12' },
            { id: 'risk', label: 'Risk Stat', placeholder: '100' },
            { id: 'ability', label: 'Ability', placeholder: 'Market Mover' },
        ], defaults: { name: 'THE WHALE', luck: '99', skill: '12', risk: '100', ability: 'Market Mover' } },
        { id: '4', label: '4. Fake Post / Tweet', fields: [
            { id: 'user', label: 'Username', placeholder: 'Housebets' },
            { id: 'handle', label: 'Handle', placeholder: '@housebets_io' },
            { id: 'text', label: 'Content', placeholder: 'Feeling cute, might drop a 5000x multiplier later idk.' },
            { id: 'stats', label: 'Stats', placeholder: '420 Retweets  69 Likes' },
        ], defaults: { user: 'Housebets', handle: '@housebets_io', text: 'Feeling cute, might drop a 5000x multiplier later idk.', stats: '420 Retweets  69 Likes' } },
        { id: '5', label: '5. Loading Bar', fields: [
            { id: 'title', label: 'Loading What?', placeholder: 'WEEKEND LUCK' },
            { id: 'percent', label: 'Percentage', placeholder: '99%' },
            { id: 'status', label: 'Status Text', placeholder: 'ALMOST THERE...' },
        ], defaults: { title: 'WEEKEND LUCK', percent: '99%', status: 'ALMOST THERE...' } },
    ],
    render: (v, accent, variantId) => {
         return (
            <svg data-svg-template={`housebets-fun-${variantId}`} width={width} height={height} viewBox={`0 0 ${width} ${height}`} xmlns="http://www.w3.org/2000/svg">
                <HousebetsGradients />
                <rect width={width} height={height} fill={theme.deepBg} />

                {/* 1. Degen Bingo */}
                {variantId === '1' && (
                    <>
                    <text x="540" y="150" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="4">{v.title}</text>
                    <g transform="translate(140, 250)">
                        {/* Row 1 */}
                        <rect x="0" y="0" width="260" height="260" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="2" />
                        <foreignObject x="10" y="80" width="240" height="100"><div style={{fontSize:'30px', textAlign:'center', color:'#fff', fontFamily:font, fontWeight:'bold'}}>{v.b1}</div></foreignObject>
                        
                        <rect x="270" y="0" width="260" height="260" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="2" />
                        <foreignObject x="280" y="80" width="240" height="100"><div style={{fontSize:'30px', textAlign:'center', color:'#fff', fontFamily:font, fontWeight:'bold'}}>{v.b2}</div></foreignObject>

                        <rect x="540" y="0" width="260" height="260" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="2" />
                        <foreignObject x="550" y="80" width="240" height="100"><div style={{fontSize:'30px', textAlign:'center', color:'#fff', fontFamily:font, fontWeight:'bold'}}>{v.b3}</div></foreignObject>

                        {/* Row 2 */}
                        <rect x="0" y="270" width="260" height="260" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="2" />
                        <foreignObject x="10" y="350" width="240" height="100"><div style={{fontSize:'30px', textAlign:'center', color:'#fff', fontFamily:font, fontWeight:'bold'}}>{v.b4}</div></foreignObject>

                        <rect x="270" y="270" width="260" height="260" fill={theme.gold} stroke={theme.cyanGlow} strokeWidth="2" />
                        <foreignObject x="280" y="350" width="240" height="100"><div style={{fontSize:'30px', textAlign:'center', color:'#000', fontFamily:font, fontWeight:'bold'}}>{v.b5}</div></foreignObject>

                        <rect x="540" y="270" width="260" height="260" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="2" />
                        <foreignObject x="550" y="350" width="240" height="100"><div style={{fontSize:'30px', textAlign:'center', color:'#fff', fontFamily:font, fontWeight:'bold'}}>{v.b6}</div></foreignObject>

                        {/* Row 3 */}
                        <rect x="0" y="540" width="260" height="260" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="2" />
                        <foreignObject x="10" y="620" width="240" height="100"><div style={{fontSize:'30px', textAlign:'center', color:'#fff', fontFamily:font, fontWeight:'bold'}}>{v.b7}</div></foreignObject>

                        <rect x="270" y="540" width="260" height="260" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="2" />
                        <foreignObject x="280" y="620" width="240" height="100"><div style={{fontSize:'30px', textAlign:'center', color:'#fff', fontFamily:font, fontWeight:'bold'}}>{v.b8}</div></foreignObject>

                        <rect x="540" y="540" width="260" height="260" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="2" />
                        <foreignObject x="550" y="620" width="240" height="100"><div style={{fontSize:'30px', textAlign:'center', color:'#fff', fontFamily:font, fontWeight:'bold'}}>{v.b9}</div></foreignObject>
                    </g>
                    <text x="540" y="1150" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>Screenshot & Circle Yours</text>
                    </>
                )}

                {/* 2. Tier List */}
                {variantId === '2' && (
                    <>
                    <text x="540" y="120" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="4">OFFICIAL TIER LIST</text>
                    
                    <g transform="translate(100, 200)">
                        {/* S Tier */}
                        <rect width="200" height="150" fill="#FF4444" stroke="#000" />
                        <text x="100" y="100" textAnchor="middle" fontSize="80" fontWeight="900" fill="#000">S</text>
                        <rect x="200" width="680" height="150" fill="#1A1A1A" stroke="#333" />
                        <text x="540" y="90" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>{v.s}</text>
                        
                        {/* A Tier */}
                        <rect y="150" width="200" height="150" fill="#FFAA44" stroke="#000" />
                        <text x="100" y="250" textAnchor="middle" fontSize="80" fontWeight="900" fill="#000">A</text>
                        <rect x="200" y="150" width="680" height="150" fill="#222" stroke="#333" />
                        <text x="540" y="240" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>{v.a}</text>

                        {/* B Tier */}
                        <rect y="300" width="200" height="150" fill="#FFFF44" stroke="#000" />
                        <text x="100" y="400" textAnchor="middle" fontSize="80" fontWeight="900" fill="#000">B</text>
                        <rect x="200" y="300" width="680" height="150" fill="#1A1A1A" stroke="#333" />
                        <text x="540" y="390" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>{v.b}</text>

                        {/* C Tier */}
                        <rect y="450" width="200" height="150" fill="#44FF44" stroke="#000" />
                        <text x="100" y="550" textAnchor="middle" fontSize="80" fontWeight="900" fill="#000">C</text>
                        <rect x="200" y="450" width="680" height="150" fill="#222" stroke="#333" />
                        <text x="540" y="540" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>{v.c}</text>
                        
                        {/* D Tier */}
                        <rect y="600" width="200" height="150" fill="#4444FF" stroke="#000" />
                        <text x="100" y="700" textAnchor="middle" fontSize="80" fontWeight="900" fill="#000">D</text>
                        <rect x="200" y="600" width="680" height="150" fill="#1A1A1A" stroke="#333" />
                        <text x="540" y="690" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>{v.d}</text>
                    </g>
                    <text x="540" y="1050" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>Agree? Disagree?</text>
                    </>
                )}

                {/* 3. Trading Card */}
                {variantId === '3' && (
                    <>
                    <rect width={width} height={height} fill="url(#gradRadial)" />
                    <rect x="140" y="150" width="800" height="1050" rx="30" fill="#000" stroke={theme.gold} strokeWidth="10" />
                    
                    {/* Header */}
                    <rect x="140" y="150" width="800" height="120" rx="20" fill={theme.gold} />
                    <text x="540" y="235" textAnchor="middle" fontSize="60" fontWeight="900" fill="#000" fontFamily={font} letterSpacing="4">{v.name}</text>
                    
                    {/* Image Area */}
                    <rect x="190" y="300" width="700" height="500" rx="10" fill="#222" />
                    <circle cx="540" cy="550" r="150" fill="#333" />
                    <text x="540" y="600" textAnchor="middle" fontSize="100" fill="#555">?</text>
                    
                    {/* Stats */}
                    <g transform="translate(190, 850)">
                        <text x="0" y="50" fontSize="40" fontWeight="bold" fill={theme.cyanGlow} fontFamily={font}>LUCK</text>
                        <text x="700" y="50" textAnchor="end" fontSize="40" fontWeight="bold" fill="#fff" fontFamily={font}>{v.luck}</text>
                        <rect x="0" y="70" width="700" height="10" fill="#333" rx="5" />
                        <rect x="0" y="70" width={parseInt(v.luck)*7} height="10" fill={theme.cyanGlow} rx="5" />

                        <text x="0" y="150" fontSize="40" fontWeight="bold" fill="#FF4444" fontFamily={font}>SKILL</text>
                        <text x="700" y="150" textAnchor="end" fontSize="40" fontWeight="bold" fill="#fff" fontFamily={font}>{v.skill}</text>
                        <rect x="0" y="170" width="700" height="10" fill="#333" rx="5" />
                        <rect x="0" y="170" width={Math.min(700, parseInt(v.skill)*7)} height="10" fill="#FF4444" rx="5" />

                        <text x="0" y="250" fontSize="40" fontWeight="bold" fill="#FFCC00" fontFamily={font}>RISK</text>
                        <text x="700" y="250" textAnchor="end" fontSize="40" fontWeight="bold" fill="#fff" fontFamily={font}>{v.risk}</text>
                        <rect x="0" y="270" width="700" height="10" fill="#333" rx="5" />
                        <rect x="0" y="270" width={Math.min(700, parseInt(v.risk)*7)} height="10" fill="#FFCC00" rx="5" />
                    </g>
                    
                    <text x="540" y="1300" textAnchor="middle" fontSize="30" fill="#888" fontFamily={font}>SPECIAL ABILITY: {v.ability}</text>
                    </>
                )}

                {/* 4. Fake Post */}
                {variantId === '4' && (
                    <>
                    <rect x="140" y="300" width="800" height="600" rx="20" fill="#fff" />
                    <g transform="translate(190, 350)">
                        <circle cx="50" cy="50" r="40" fill="#000" />
                        <text x="110" y="45" fontSize="35" fontWeight="bold" fill="#000" fontFamily={font}>{v.user}</text>
                        <text x="110" y="85" fontSize="25" fill="#666" fontFamily={font}>{v.handle} • 2h</text>
                        <text x="700" y="50" textAnchor="end" fontSize="40" fill="#666">...</text>
                    </g>
                    <foreignObject x="190" y="480" width="700" height="300">
                        <div  style={{color: '#000', fontSize: '45px', fontFamily: font, lineHeight: '1.4'}}>
                            {v.text}
                        </div>
                    </foreignObject>
                    <line x1="190" y1="780" x2="890" y2="780" stroke="#eee" strokeWidth="2" />
                    <text x="190" y="830" fontSize="25" fill="#666" fontFamily={font}>{v.stats}</text>
                    
                    <text x="540" y="1100" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font}>DID WE LIE?</text>
                    </>
                )}

                {/* 5. Loading Bar */}
                {variantId === '5' && (
                    <>
                    <text x="540" y="400" textAnchor="middle" fontSize="80" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="4" style={{textTransform:'uppercase'}}>{v.title}</text>
                    
                    <rect x="140" y="600" width="800" height="100" rx="50" fill="#1A383B" stroke={theme.cyanGlow} strokeWidth="4" />
                    <rect x="140" y="600" width="750" height="100" rx="50" fill={theme.cyanGlow} />
                    
                    <text x="540" y="800" textAnchor="middle" fontSize="120" fontWeight="900" fill="#fff" fontFamily={font}>{v.percent}</text>
                    <text x="540" y="900" textAnchor="middle" fontSize="40" fill={theme.gold} fontFamily={font} className="animate-pulse">{v.status}</text>
                    </>
                )}
            </svg>
         );
    }
};





