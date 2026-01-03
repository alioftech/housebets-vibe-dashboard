import React from 'react';
import { TemplateDef } from '../template-types';
import { font, theme, HousebetsGradients } from './housebets-shared';

const width = 1080;
const height = 1080; // Default Square

export const housebetsAds: TemplateDef = {
    id: 'housebets_ads',
    label: 'Ads & PPC',
    category: 'Ads',
    brandId: ['housebets'],
    rendererType: 'svg',
    variants: [
        { id: '1', label: '1. Sign Up Bonus (Square)', fields: [
            { id: 'offer', label: 'Offer', placeholder: '300% BONUS' },
            { id: 'cta', label: 'CTA', placeholder: 'SIGN UP NOW' },
            { id: 'sub', label: 'Subtext', placeholder: '+ 50 Free Spins' },
        ], defaults: { offer: '300% BONUS', cta: 'SIGN UP NOW', sub: '+ 50 FREE SPINS' } },
        { id: '2', label: '2. Facebook Link (Landscape)', fields: [
            { id: 'title', label: 'Title', placeholder: 'Play the Best Crypto Casino' },
            { id: 'desc', label: 'Desc', placeholder: 'Instant Withdrawals. No KYC.' },
            { id: 'btn', label: 'Button', placeholder: 'Play Now' },
        ], defaults: { title: 'Play the Best Crypto Casino', desc: 'Instant Withdrawals. No KYC. 5000+ Games.', btn: 'Play Now' } },
        { id: '3', label: '3. Testimonial Ad', fields: [
            { id: 'stars', label: 'Stars', placeholder: '⭐⭐⭐⭐⭐' },
            { id: 'quote', label: 'Quote', placeholder: 'Best casino ever!' },
            { id: 'user', label: 'User', placeholder: '- John D.' },
        ], defaults: { stars: '⭐⭐⭐⭐⭐', quote: '"Withdrawals are actually instant. Never playing anywhere else."', user: '- CryptoWhale99' } },
    ],
    render: (v, accent, variantId) => {
        // Dynamic Height for FB Link Ad
        const currentHeight = variantId === '2' ? 628 : 1080;
        const currentWidth = variantId === '2' ? 1200 : 1080;

         return (
            <svg data-svg-template={`housebets-ads-${variantId}`} width={currentWidth} height={currentHeight} viewBox={`0 0 ${currentWidth} ${currentHeight}`} xmlns="http://www.w3.org/2000/svg">
                <HousebetsGradients />
                <rect width={currentWidth} height={currentHeight} fill={theme.deepBg} />

                {/* 1. Sign Up Bonus */}
                {variantId === '1' && (
                    <>
                    <rect width={currentWidth} height={currentHeight} fill="url(#gradRadial)" />
                    <circle cx="540" cy="540" r="400" fill={theme.cyanGlow} opacity="0.1" filter="url(#glow)" />
                    
                    <text x="540" y="300" textAnchor="middle" fontSize="60" fill="#fff" fontFamily={font} letterSpacing="4">NEW PLAYER OFFER</text>
                    <text x="540" y="550" textAnchor="middle" fontSize="180" fontWeight="900" fill={theme.gold} fontFamily={font} filter="url(#glow)">{v.offer}</text>
                    <text x="540" y="680" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font}>{v.sub}</text>
                    
                    <rect x="240" y="800" width="600" height="150" rx="75" fill={theme.cyanGlow} />
                    <text x="540" y="895" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#000" fontFamily={font}>{v.cta}</text>
                    </>
                )}

                {/* 2. Facebook Link (1200x628) */}
                {variantId === '2' && (
                    <>
                    <rect width="1200" height="628" fill="#0E2325" />
                    <rect x="600" width="600" height="628" fill="url(#gradRadial)" />
                    
                    {/* Left Side: Text */}
                    <g transform="translate(50, 150)">
                        <text x="0" y="50" fontSize="60" fontWeight="900" fill="#fff" fontFamily={font} style={{textTransform:'uppercase'}}>{v.title.split(' ').slice(0,3).join(' ')}</text>
                        <text x="0" y="120" fontSize="60" fontWeight="900" fill="#fff" fontFamily={font} style={{textTransform:'uppercase'}}>{v.title.split(' ').slice(3).join(' ')}</text>
                        <text x="0" y="200" fontSize="30" fill="#aaa" fontFamily={font}>{v.desc}</text>
                        
                        <rect x="0" y="280" width="300" height="80" rx="40" fill={theme.gold} />
                        <text x="150" y="335" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#000" fontFamily={font}>{v.btn}</text>
                    </g>
                    
                    {/* Right Side: Graphic */}
                    <circle cx="900" cy="314" r="200" fill={theme.cyanGlow} opacity="0.2" />
                    <text x="900" y="350" textAnchor="middle" fontSize="150">🎰</text>
                    </>
                )}

                {/* 3. Testimonial */}
                {variantId === '3' && (
                    <>
                    <rect width={currentWidth} height={currentHeight} fill={theme.deepBg} />
                    <text x="540" y="300" textAnchor="middle" fontSize="100" fill={theme.gold}>{v.stars}</text>
                    
                    <foreignObject x="140" y="400" width="800" height="400">
                        <div  style={{color: '#fff', fontSize: '70px', fontFamily: font, textAlign: 'center', fontStyle: 'italic', fontWeight: 'bold'}}>
                            {v.quote}
                        </div>
                    </foreignObject>
                    
                    <text x="540" y="900" textAnchor="middle" fontSize="50" fill={theme.cyanGlow} fontFamily={font}>{v.user}</text>
                    </>
                )}
            </svg>
         );
    }
};





