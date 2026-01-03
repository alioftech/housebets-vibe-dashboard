import React from 'react';
import { TemplateDef } from '../template-types';
import { font, theme, HousebetsGradients } from './housebets-shared';

export const housebetsDisplay: TemplateDef = {
    id: 'housebets_display',
    label: 'Display Banners (Coinzilla/Web)',
    category: 'Display Ads',
    brandId: ['housebets'],
    rendererType: 'svg',
    variants: [
        { id: '1', label: '1. Medium Rectangle (300x250)', fields: [
            { id: 'h1', label: 'Headline', placeholder: '100% BONUS' },
            { id: 'h2', label: 'Subhead', placeholder: 'INSTANT PAYOUTS' },
            { id: 'cta', label: 'Button', placeholder: 'PLAY NOW' },
        ], defaults: { h1: '100% BONUS', h2: 'INSTANT PAYOUTS', cta: 'PLAY NOW' } },
        { id: '2', label: '2. Leaderboard (728x90)', fields: [
            { id: 'h1', label: 'Headline', placeholder: 'CRYPTO CASINO' },
            { id: 'h2', label: 'Offer', placeholder: 'UP TO 1 BTC BONUS' },
            { id: 'cta', label: 'Button', placeholder: 'JOIN' },
        ], defaults: { h1: 'CRYPTO CASINO', h2: 'UP TO 1 BTC BONUS', cta: 'JOIN NOW' } },
        { id: '3', label: '3. Skyscraper (160x600)', fields: [
            { id: 'v1', label: 'Vertical Text', placeholder: 'WIN BIG' },
            { id: 'offer', label: 'Offer', placeholder: '50 SPINS' },
            { id: 'cta', label: 'Button', placeholder: 'PLAY' },
        ], defaults: { v1: 'WIN BIG', offer: '50 FREE SPINS', cta: 'PLAY' } },
        { id: '4', label: '4. Mobile Banner (320x50)', fields: [
            { id: 'text', label: 'Text', placeholder: '300% Deposit Bonus' },
            { id: 'cta', label: 'Button', placeholder: 'Get It' },
        ], defaults: { text: '300% Deposit Bonus', cta: 'GET IT' } },
    ],
    render: (v, accent, variantId) => {
        let w = 300, h = 250;
        if (variantId === '2') { w = 728; h = 90; }
        if (variantId === '3') { w = 160; h = 600; }
        if (variantId === '4') { w = 320; h = 50; }

         return (
            <svg data-svg-template={`housebets-display-${variantId}`} width={w} height={h} viewBox={`0 0 ${w} ${h}`} xmlns="http://www.w3.org/2000/svg">
                <HousebetsGradients />
                <rect width={w} height={h} fill={theme.deepBg} stroke={theme.gold} strokeWidth="1" />

                {/* 1. Medium Rectangle (300x250) */}
                {variantId === '1' && (
                    <>
                    <rect width={w} height={h} fill="url(#gradRadial)" />
                    <text x={w/2} y="80" textAnchor="middle" fontSize="40" fontWeight="900" fill="#fff" fontFamily={font}>{v.h1}</text>
                    <text x={w/2} y="130" textAnchor="middle" fontSize="25" fill={theme.cyanGlow} fontFamily={font}>{v.h2}</text>
                    <rect x="50" y="170" width="200" height="50" rx="25" fill={theme.gold} />
                    <text x={w/2} y="205" textAnchor="middle" fontSize="25" fontWeight="bold" fill="#000" fontFamily={font}>{v.cta}</text>
                    </>
                )}

                {/* 2. Leaderboard (728x90) */}
                {variantId === '2' && (
                    <>
                    <rect width={w} height={h} fill="#0E2325" />
                    <circle cx="50" cy="45" r="30" fill={theme.gold} />
                    <text x="50" y="55" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#000">H</text>
                    
                    <text x="120" y="60" fontSize="40" fontWeight="900" fill="#fff" fontFamily={font}>{v.h1}</text>
                    <text x="450" y="60" textAnchor="end" fontSize="30" fill={theme.cyanGlow} fontFamily={font} fontWeight="bold">{v.h2}</text>
                    
                    <rect x="500" y="15" width="200" height="60" rx="30" fill={theme.gold} />
                    <text x="600" y="55" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#000" fontFamily={font}>{v.cta}</text>
                    </>
                )}

                {/* 3. Skyscraper (160x600) */}
                {variantId === '3' && (
                    <>
                    <rect width={w} height={h} fill="url(#gradRadial)" />
                    <text x="80" y="100" textAnchor="middle" fontSize="60" fontWeight="900" fill={theme.gold} fontFamily={font} style={{writingMode: 'vertical-rl', textOrientation: 'upright'}}>{v.v1}</text>
                    <rect x="20" y="300" width="120" height="120" rx="60" fill={theme.cyanGlow} opacity="0.2" />
                    <text x="80" y="350" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#fff" fontFamily={font}>{v.offer.split(' ')[0]}</text>
                    <text x="80" y="380" textAnchor="middle" fontSize="20" fill="#fff" fontFamily={font}>{v.offer.split(' ').slice(1).join(' ')}</text>
                    
                    <rect x="20" y="500" width="120" height="60" rx="30" fill={theme.gold} />
                    <text x="80" y="540" textAnchor="middle" fontSize="25" fontWeight="bold" fill="#000" fontFamily={font}>{v.cta}</text>
                    </>
                )}

                {/* 4. Mobile Banner (320x50) */}
                {variantId === '4' && (
                    <>
                    <rect width={w} height={h} fill="#0E2325" />
                    <circle cx="25" cy="25" r="15" fill={theme.gold} />
                    
                    <text x="50" y="35" fontSize="20" fontWeight="bold" fill="#fff" fontFamily={font}>{v.text}</text>
                    
                    <rect x="230" y="10" width="80" height="30" rx="15" fill={theme.cyanGlow} />
                    <text x="270" y="30" textAnchor="middle" fontSize="15" fontWeight="bold" fill="#000" fontFamily={font}>{v.cta}</text>
                    </>
                )}
            </svg>
         );
    }
};





