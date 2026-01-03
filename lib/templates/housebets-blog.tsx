import React from 'react';
import { TemplateDef } from '../template-types';
import { font, width, height, theme, HousebetsGradients } from './housebets-shared';

export const housebetsBlog: TemplateDef = {
    id: 'housebets_blog',
    label: 'Blog & Content Assets',
    category: 'Blog Assets',
    brandId: ['housebets'],
    rendererType: 'svg',
    variants: [
        { id: '1', label: '1. Featured Header', fields: [
            { id: 'cat', label: 'Category', placeholder: 'STRATEGY' },
            { id: 'title', label: 'Title', placeholder: 'How to Win at Blackjack' },
            { id: 'author', label: 'Author', placeholder: 'By Alex K.' },
            { id: 'time', label: 'Read Time', placeholder: '5 min read' },
        ], defaults: { cat: 'STRATEGY', title: 'How to Win at Blackjack: 5 Pro Tips', author: 'By Alex K.', time: '5 min read' } },
        { id: '2', label: '2. Comparison Chart', fields: [
            { id: 't1', label: 'Left Title', placeholder: 'Traditional' },
            { id: 't2', label: 'Right Title', placeholder: 'Crypto Casino' },
            { id: 'p1', label: 'Left Point 1', placeholder: 'Slow Payouts' },
            { id: 'p2', label: 'Right Point 1', placeholder: 'Instant Withdrawals' },
            { id: 'p3', label: 'Left Point 2', placeholder: 'KYC Required' },
            { id: 'p4', label: 'Right Point 2', placeholder: 'No KYC' },
        ], defaults: { t1: 'Traditional', t2: 'Housebets', p1: 'Slow Payouts (3-5 Days)', p2: 'Instant Withdrawals', p3: 'High Fees', p4: 'Zero Fees' } },
        { id: '3', label: '3. Key Takeaways', fields: [
            { id: 'title', label: 'Box Title', placeholder: 'KEY TAKEAWAYS' },
            { id: 'p1', label: 'Point 1', placeholder: 'Manage your bankroll' },
            { id: 'p2', label: 'Point 2', placeholder: 'Understand RTP' },
            { id: 'p3', label: 'Point 3', placeholder: 'Use bonuses wisely' },
        ], defaults: { title: 'KEY TAKEAWAYS', p1: 'Manage your bankroll carefully', p2: 'Understand the RTP of each game', p3: 'Use welcome bonuses wisely' } },
        { id: '4', label: '4. Quote Card', fields: [
            { id: 'quote', label: 'Quote', placeholder: 'Luck favors the bold.' },
            { id: 'author', label: 'Author', placeholder: '- Pro Player' },
        ], defaults: { quote: '"The house edge is real, but short-term variance is where the money is made."', author: '- Pro Gambler' } },
        { id: '5', label: '5. Author Profile', fields: [
            { id: 'name', label: 'Name', placeholder: 'Sarah Connor' },
            { id: 'role', label: 'Role', placeholder: 'Casino Expert' },
            { id: 'bio', label: 'Bio', placeholder: 'Analyzing odds since 2015...' },
        ], defaults: { name: 'Sarah Connor', role: 'Head of Poker Strategy', bio: 'Analyzing odds since 2015. Helping players maximize their EV.' } },
        { id: '6', label: '6. Did You Know?', fields: [
            { id: 'title', label: 'Title', placeholder: 'DID YOU KNOW?' },
            { id: 'fact', label: 'Fact', placeholder: 'The longest roulette streak...' },
        ], defaults: { title: 'DID YOU KNOW?', fact: 'The longest recorded streak of one color in Roulette history was 32 reds in a row!' } },
    ],
    render: (v, accent, variantId) => {
         return (
            <svg data-svg-template={`housebets-blog-${variantId}`} width={width} height={height} viewBox={`0 0 ${width} ${height}`} xmlns="http://www.w3.org/2000/svg">
                <HousebetsGradients />
                <rect width={width} height={height} fill={theme.deepBg} />

                {/* 1. Featured Header */}
                {variantId === '1' && (
                    <>
                    <rect width={width} height={height} fill="url(#gradRadial)" />
                    <rect x="100" y="100" width="300" height="60" rx="30" fill={theme.cyanGlow} />
                    <text x="250" y="142" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#000" fontFamily={font} letterSpacing="2" style={{textTransform: 'uppercase'}}>{v.cat}</text>
                    
                    <foreignObject x="100" y="250" width="880" height="600">
                        <div  style={{color: '#fff', fontSize: '120px', fontFamily: font, fontWeight: '900', lineHeight: '1.1'}}>
                            {v.title}
                        </div>
                    </foreignObject>
                    
                    <g transform="translate(100, 1100)">
                        <circle r="50" cy="20" fill="#333" />
                        <text x="80" y="15" fontSize="40" fontWeight="bold" fill="#fff" fontFamily={font}>{v.author}</text>
                        <text x="80" y="65" fontSize="30" fill="#888" fontFamily={font}>{v.time}</text>
                    </g>
                    </>
                )}

                {/* 2. Comparison Chart */}
                {variantId === '2' && (
                    <>
                    <text x="540" y="150" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="4">VERSUS</text>
                    
                    <g transform="translate(50, 250)">
                        <rect width="480" height="150" rx="20" fill="#333" />
                        <text x="240" y="90" textAnchor="middle" fontSize="50" fontWeight="bold" fill="#888" fontFamily={font}>{v.t1}</text>
                        
                        <rect y="200" width="480" height="200" rx="20" fill="#222" />
                        <text x="240" y="310" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>❌ {v.p1}</text>
                        
                        <rect y="450" width="480" height="200" rx="20" fill="#222" />
                        <text x="240" y="560" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>❌ {v.p3}</text>
                    </g>
                    
                    <g transform="translate(550, 250)">
                        <rect width="480" height="150" rx="20" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="2" />
                        <text x="240" y="90" textAnchor="middle" fontSize="50" fontWeight="bold" fill={theme.cyanGlow} fontFamily={font}>{v.t2}</text>
                        
                        <rect y="200" width="480" height="200" rx="20" fill={theme.cardBg} />
                        <text x="240" y="310" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>✅ {v.p2}</text>
                        
                        <rect y="450" width="480" height="200" rx="20" fill={theme.cardBg} />
                        <text x="240" y="560" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>✅ {v.p4}</text>
                    </g>
                    
                    <circle cx="540" cy="325" r="40" fill="#000" stroke="#555" strokeWidth="4" />
                    <text x="540" y="340" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#fff">VS</text>
                    </>
                )}

                {/* 3. Key Takeaways */}
                {variantId === '3' && (
                    <>
                    <rect x="140" y="250" width="800" height="800" rx="40" fill={theme.cardBg} stroke={theme.gold} strokeWidth="6" />
                    <text x="540" y="380" textAnchor="middle" fontSize="60" fontWeight="bold" fill={theme.gold} fontFamily={font} letterSpacing="4" style={{textTransform: 'uppercase'}}>{v.title}</text>
                    <line x1="240" y1="420" x2="840" y2="420" stroke="#333" strokeWidth="2" />
                    
                    <g transform="translate(240, 550)">
                        <circle cx="0" cy="-15" r="15" fill={theme.cyanGlow} />
                        <text x="50" y="0" fontSize="45" fill="#fff" fontFamily={font}>{v.p1}</text>
                    </g>
                    <g transform="translate(240, 700)">
                        <circle cx="0" cy="-15" r="15" fill={theme.cyanGlow} />
                        <text x="50" y="0" fontSize="45" fill="#fff" fontFamily={font}>{v.p2}</text>
                    </g>
                    <g transform="translate(240, 850)">
                        <circle cx="0" cy="-15" r="15" fill={theme.cyanGlow} />
                        <text x="50" y="0" fontSize="45" fill="#fff" fontFamily={font}>{v.p3}</text>
                    </g>
                    </>
                )}

                {/* 4. Quote Card */}
                {variantId === '4' && (
                    <>
                    <text x="540" y="300" textAnchor="middle" fontSize="200" fontWeight="bold" fill={theme.cyanGlow} fontFamily="serif">“</text>
                    <foreignObject x="190" y="400" width="700" height="600">
                        <div  style={{color: '#fff', fontSize: '70px', fontFamily: font, fontStyle: 'italic', textAlign: 'center', lineHeight: '1.4'}}>
                            {v.quote}
                        </div>
                    </foreignObject>
                    <line x1="440" y1="1000" x2="640" y2="1000" stroke={theme.gold} strokeWidth="4" />
                    <text x="540" y="1100" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#fff" fontFamily={font}>{v.author}</text>
                    </>
                )}

                {/* 5. Author Profile */}
                {variantId === '5' && (
                    <>
                    <rect x="140" y="400" width="800" height="500" rx="40" fill={theme.cardBg} />
                    <circle cx="540" cy="400" r="120" fill="#333" stroke={theme.deepBg} strokeWidth="10" />
                    <text x="540" y="600" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font}>{v.name}</text>
                    <text x="540" y="660" textAnchor="middle" fontSize="35" fill={theme.cyanGlow} fontFamily={font} style={{textTransform: 'uppercase'}}>{v.role}</text>
                    
                    <foreignObject x="240" y="720" width="600" height="150">
                        <div  style={{color: '#aaa', fontSize: '30px', fontFamily: font, textAlign: 'center'}}>
                            {v.bio}
                        </div>
                    </foreignObject>
                    
                    <g transform="translate(420, 850)">
                         <circle r="30" fill="#fff" opacity="0.1" />
                         <circle cx="80" r="30" fill="#fff" opacity="0.1" />
                         <circle cx="160" r="30" fill="#fff" opacity="0.1" />
                    </g>
                    </>
                )}

                {/* 6. Did You Know? */}
                {variantId === '6' && (
                    <>
                    <rect width={width} height={height} fill={theme.deepBg} />
                    <circle cx="540" cy="400" r="200" fill={theme.gold} opacity="0.2" filter="url(#glow)" />
                    <text x="540" y="450" textAnchor="middle" fontSize="250" fill={theme.gold}>?</text>
                    
                    <text x="540" y="750" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="4" style={{textTransform: 'uppercase'}}>{v.title}</text>
                    
                    <rect x="140" y="850" width="800" height="300" rx="20" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="2" />
                    <foreignObject x="190" y="900" width="700" height="200">
                        <div  style={{color: '#fff', fontSize: '50px', fontFamily: font, textAlign: 'center', lineHeight: '1.4'}}>
                            {v.fact}
                        </div>
                    </foreignObject>
                    </>
                )}
            </svg>
         );
    }
};





