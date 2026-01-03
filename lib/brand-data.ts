export const BRAND_CORE = {
    mission: "To be the premier destination for high-stakes entertainment and VIP betting experiences.",
    vision: "Redefining the digital casino through luxury, transparency, and innovation.",
    promise: "The Gold Standard of Betting.",
    extendedPromise: "Housebets delivers a high-octane, secure, and luxury-tier betting environment where every player is treated like a VIP. We combine the thrill of the house with the precision of state-of-the-art tech.",
    values: ["Luxury", "Thrills", "Security"]
};

export const CORE_VIBES = [
    { title: "High Stakes", desc: "Every interaction should feel like a multi-million dollar moment.", icon: "Zap" },
    { title: "Integrity", desc: "Fairness and transparency are the bedrocks of our house.", icon: "Hammer" },
    { title: "Pulse", desc: "Live, dynamic, and always responsive to the market.", icon: "Rocket" }
];

export const VISUAL_SYSTEM = {
    colors: {
        primary: { name: 'Deep Dark Teal', hex: '#051011', usage: 'Main background' },
        secondary: { name: 'Gold', hex: '#F4C430', usage: 'VIP highlights, crowns, coins' },
        accent: { name: 'Bright Cyan', hex: '#66F9F0', usage: 'Glow effects, action buttons' },
        background: { name: 'Deep Dark Teal', hex: '#051011', usage: 'Page background' },
        tonal: {
            50: { hex: "#E6FFFE", label: "Cyan Tint", usage: "Subtle highlights" },
            100: { hex: "#CCFFF1", label: "Cyan Light", usage: "Faint glows" },
            200: { hex: "#99FDF7", label: "Cyan Soft", usage: "Interactive elements" },
            500: { hex: "#66F9F0", label: "Primary Cyan", usage: "Main Call to Action" },
            600: { hex: "#33D6CE", label: "Deep Cyan", usage: "Hover states" },
            800: { hex: "#1A2E30", label: "Teal Border", usage: "Card borders" },
            900: { hex: "#051011", label: "Main Teal", usage: "Backgrounds" }
        },
        semantic: {
            success: { name: 'Emerald', hex: '#10B981', usage: 'Wins and successful transactions' },
            error: { name: 'Crimson', hex: '#EF4444', usage: 'Losses or system errors' },
            warning: { name: 'Amber', hex: '#F59E0B', usage: 'Important notices' },
            info: { name: 'Gold', hex: '#F4C430', usage: 'VIP information' }
        }
    },
    gradients: [
        {
            name: "VIP Gold",
            class: "bg-gradient-to-r from-[#F4C430] to-[#D4A017]",
            css: "background: linear-gradient(to right, #F4C430, #D4A017)",
            description: "Used for VIP status and premium headers",
        },
        {
            name: "Cyber Glow",
            class: "bg-gradient-to-r from-[#66F9F0] to-[#33D6CE]",
            css: "background: linear-gradient(to right, #66F9F0, #33D6CE)",
            description: "Action buttons and digital elements",
        },
        {
            name: "Teal Depth",
            class: "bg-gradient-to-b from-[#0A1F21] to-[#051011]",
            css: "background: linear-gradient(to bottom, #0A1F21, #051011)",
            description: "Main section backgrounds",
        }
    ],
    typography: {
        primary: { name: "Roobert", var: "var(--font-roobert)", usage: "General UI, luxury headlines" },
        technical: { name: "Geist Mono", var: "var(--font-geist-mono)", usage: "Odds, data, transaction IDs" }
    }
};
