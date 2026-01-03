import { BRAND_CORE, VISUAL_SYSTEM } from './brand-data';

export interface Brand {
    id: string;
    name: string;
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        text: string;
    };
    font: string;
    logo: string;
    identity: {
        mission: string;
        vision: string;
        promise: string;
        values: string[];
    };
    categories: string[];
}

export const brands: Brand[] = [
    {
        id: 'housebets',
        name: 'Housebets',
        colors: {
            primary: VISUAL_SYSTEM.colors.accent.hex, // Cyan
            accent: VISUAL_SYSTEM.colors.accent.hex,
            secondary: VISUAL_SYSTEM.colors.secondary.hex, // Gold
            background: VISUAL_SYSTEM.colors.background.hex, // Deep Teal
            text: '#FFFFFF'
        },
        font: "var(--font-geist)",
        logo: '/icon.svg',
        identity: {
            mission: BRAND_CORE.mission,
            vision: BRAND_CORE.vision,
            promise: BRAND_CORE.promise,
            values: BRAND_CORE.values
        },
        categories: ['Casino Wins', 'Sports Betting', 'Promotions', 'VIP Experience', 'Live Streams']
    }
];
