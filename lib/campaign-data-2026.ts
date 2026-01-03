import { TemplateKey } from './template-types';

export type Quarter = 'Q1' | 'Q2' | 'Q3' | 'Q4';
export type Month = 'Jan' | 'Feb' | 'Mar' | 'Apr' | 'May' | 'Jun' | 'Jul' | 'Aug' | 'Sep' | 'Oct' | 'Nov' | 'Dec';

export interface CampaignAsset {
    id: string;
    title: string;
    month: Month;
    quarter: Quarter;
    theme: string;
    type: 'Carousel' | 'Infographic' | 'Update' | 'Banner' | 'Social' | 'Human' | 'Leadership';
    templateId: TemplateKey;
    variantId: string;
    data: Record<string, string>;
}

// --- Helper to generate assets ---
const generateAssets = (): CampaignAsset[] => {
    const assets: CampaignAsset[] = [];

    // --- Q1: JAN - KICKSTART EFFICIENCY ---
    // Theme: Speed, reclaiming time, setting up systems.

    // 1. Carousels (5)
    assets.push(
        {
            id: 'q1-jan-car-01', title: 'The 4-Step Efficiency Framework', month: 'Jan', quarter: 'Q1', theme: 'Kickstart Efficiency', type: 'Carousel', templateId: 'medalsocial_carousels', variantId: '3',
            data: { step_num: '01', title: 'Audit Your Tools', desc: 'Identify every manual task in your current workflow.', tip: 'Look for copy-paste loops.' }
        },
        {
            id: 'q1-jan-car-02', title: 'Stop Manually Posting', month: 'Jan', quarter: 'Q1', theme: 'Kickstart Efficiency', type: 'Carousel', templateId: 'medalsocial_carousels', variantId: '1',
            data: { hook: 'RECLAIM YOUR TIME', subhook: 'Automation is the answer.', brand: 'Medal Social' }
        },
        {
            id: 'q1-jan-car-03', title: 'The Manual Trap', month: 'Jan', quarter: 'Q1', theme: 'Kickstart Efficiency', type: 'Carousel', templateId: 'medalsocial_carousels', variantId: '2',
            data: { problem: 'The Manual Trap', stat: '15h', context: 'Lost per week on admin', pain: 'Draining your creativity.' }
        },
        {
            id: 'q1-jan-car-04', title: 'AI vs Human Roles', month: 'Jan', quarter: 'Q1', theme: 'Kickstart Efficiency', type: 'Carousel', templateId: 'medalsocial_carousels', variantId: '4',
            data: { myth: 'AI does everything', reality: 'AI scales your strategy', context: 'You lead. The machine executes.' }
        },
        {
            id: 'q1-jan-car-05', title: 'Efficiency CTA', month: 'Jan', quarter: 'Q1', theme: 'Kickstart Efficiency', type: 'Carousel', templateId: 'medalsocial_carousels', variantId: '5',
            data: { cta: 'Start Saving Time', website: 'medalsocial.com', subtext: 'Join the efficiency movement.' }
        }
    );

    // 2. Infographics (2)
    assets.push(
        {
            id: 'q1-jan-info-02', title: 'Workflow Before/After', month: 'Jan', quarter: 'Q1', theme: 'Kickstart Efficiency', type: 'Infographic', templateId: 'medalsocial_infographics', variantId: '1',
            data: { col1: 'Manual Chaos', col2: 'Automated Flow', row1_left: 'Scattered docs', row1_right: 'Central hub', row2_left: 'Missed posts', row2_right: 'Auto-schedule', row3_left: 'Zero data', row3_right: 'Live insights', row4_left: 'High Stress', row4_right: 'Peace of Mind' }
        }
    );

    // 3. Product Update (1) - REMOVED PROMO


    // 6. Human/Social Proof (2)
    assets.push(
        {
            id: 'q1-jan-hum-01', title: 'Founder Workflow', month: 'Jan', quarter: 'Q1', theme: 'Kickstart Efficiency', type: 'Human', templateId: 'medalsocial_human', variantId: '1',
            data: { image: '', role: 'CREATOR', ai_task: 'DISTRIBUTION', headline: 'I Create. It Distributes.' }
        },
        {
            id: 'q1-jan-hum-02', title: 'User Win', month: 'Jan', quarter: 'Q1', theme: 'Kickstart Efficiency', type: 'Human', templateId: 'medalsocial_human', variantId: '2',
            data: { image: '', quote: '“I finally have time to focus on strategy again.”', name: 'Jamie L.', title: 'Growth Lead' }
        }
    );

    // 7. Thought Leadership (3)
    assets.push(
        {
            id: 'q1-jan-lead-01', title: 'The Efficiency Gap', month: 'Jan', quarter: 'Q1', theme: 'Kickstart Efficiency', type: 'Leadership', templateId: 'medalsocial_leadership', variantId: '3',
            data: { title: 'The Efficiency Gap', label_y: 'Output', label_x: 'Time', curve_label: 'With Automation' }
        },
        {
            id: 'q1-jan-lead-02', title: 'Contrarian Take', month: 'Jan', quarter: 'Q1', theme: 'Kickstart Efficiency', type: 'Leadership', templateId: 'medalsocial_leadership', variantId: '1',
            data: { statement: 'Hustle Culture is Dead.', elaboration: 'Smart systems outperform hard work every time.', author: 'Medal Social' }
        },
        {
            id: 'q1-jan-lead-03', title: 'Term: Leverage', month: 'Jan', quarter: 'Q1', theme: 'Kickstart Efficiency', type: 'Leadership', templateId: 'medalsocial_leadership', variantId: '4',
            data: { term: ' leverage', pronunciation: '/ˈlev(ə)rij/', type: 'noun', definition: 'Using automation to achieve maximum impact with minimum input.' }
        }
    );

    // --- Q1: FEB - LOVE YOUR GROWTH ---
    // Theme: ROI, scaling, metrics.

    // 1. Carousels (5)
    assets.push(
        {
            id: 'q1-feb-car-01', title: 'ROI Framework', month: 'Feb', quarter: 'Q1', theme: 'Love Your Growth', type: 'Carousel', templateId: 'medalsocial_carousels', variantId: '3',
            data: { step_num: '01', title: 'Track Everything', desc: 'If you can\'t measure it, you can\'t improve it.', tip: 'Use unified analytics.' }
        },
        {
            id: 'q1-feb-car-02', title: 'Growth Cover', month: 'Feb', quarter: 'Q1', theme: 'Love Your Growth', type: 'Carousel', templateId: 'medalsocial_carousels', variantId: '1',
            data: { hook: 'DOUBLE YOUR REACH', subhook: 'Without doubling your effort.', brand: 'Medal Social' }
        },
        {
            id: 'q1-feb-car-03', title: 'The Growth Problem', month: 'Feb', quarter: 'Q1', theme: 'Love Your Growth', type: 'Carousel', templateId: 'medalsocial_carousels', variantId: '2',
            data: { problem: 'Stagnant Growth', stat: '0%', context: 'Organic reach is dying', pain: 'You need a multiplier.' }
        },
        {
            id: 'q1-feb-car-04', title: 'Paid vs Organic', month: 'Feb', quarter: 'Q1', theme: 'Love Your Growth', type: 'Carousel', templateId: 'medalsocial_carousels', variantId: '4',
            data: { myth: 'Pay to win', reality: 'Consistency wins', context: 'Algorithms love frequency.' }
        },
        {
            id: 'q1-feb-car-05', title: 'Growth CTA', month: 'Feb', quarter: 'Q1', theme: 'Love Your Growth', type: 'Carousel', templateId: 'medalsocial_carousels', variantId: '5',
            data: { cta: 'Start Scaling', website: 'medalsocial.com', subtext: 'See your metrics fly.' }
        }
    );

    // 2. Infographics (2)
    assets.push(
        {
            id: 'q1-feb-info-01', title: 'ROI Metrics', month: 'Feb', quarter: 'Q1', theme: 'Love Your Growth', type: 'Infographic', templateId: 'medalsocial_infographics', variantId: '5',
            data: { c1: 'Quality', c2: 'Scale', c3: 'Speed', center: 'Medal Social' }
        },
        {
            id: 'q1-feb-info-02', title: 'Cost of Inaction', month: 'Feb', quarter: 'Q1', theme: 'Love Your Growth', type: 'Infographic', templateId: 'medalsocial_infographics', variantId: '3',
            data: { title: 'The Cost of Waiting', tool1_name: 'Lost Leads', tool1_cost: '$10k', tool2_name: 'Wasted Ad Spend', tool2_cost: '$5k', tool3_name: 'Manual Labor', tool3_cost: '$2k', medal_cost: 'Growth', savings: 'Priceless' }
        }
    );

    // 3. Product Update (1) - REMOVED PROMO


    // 6. Human/Social Proof (2)
    assets.push(
        {
            id: 'q1-feb-hum-01', title: 'Team Win', month: 'Feb', quarter: 'Q1', theme: 'Love Your Growth', type: 'Human', templateId: 'medalsocial_human', variantId: '5',
            data: { image: '', metric: '$100k', caption: 'In pipeline generated this month.' }
        },
        {
            id: 'q1-feb-hum-02', title: 'User Quote', month: 'Feb', quarter: 'Q1', theme: 'Love Your Growth', type: 'Human', templateId: 'medalsocial_human', variantId: '6',
            data: { title: 'Growth Stories', quote1: 'Doubled my leads.', author1: '@alex', quote2: 'Finally clear ROI.', author2: '@sam', quote3: 'Best tool ever.', author3: '@pat' }
        }
    );

    // 7. Thought Leadership (3)
    assets.push(
        {
            id: 'q1-feb-lead-01', title: 'The Growth Chart', month: 'Feb', quarter: 'Q1', theme: 'Love Your Growth', type: 'Leadership', templateId: 'medalsocial_leadership', variantId: '3',
            data: { title: 'Compounding Returns', label_y: 'Revenue', label_x: 'Consistency', curve_label: 'Medal Effect' }
        },
        {
            id: 'q1-feb-lead-02', title: 'Bold Take', month: 'Feb', quarter: 'Q1', theme: 'Love Your Growth', type: 'Leadership', templateId: 'medalsocial_leadership', variantId: '1',
            data: { statement: 'Stop "Growth Hacking".', elaboration: 'Build a sustainable engine instead.', author: 'Medal Team' }
        },
        {
            id: 'q1-feb-lead-03', title: 'Term: Velocity', month: 'Feb', quarter: 'Q1', theme: 'Love Your Growth', type: 'Leadership', templateId: 'medalsocial_leadership', variantId: '4',
            data: { term: 'Velocity', pronunciation: '/vəˈläsədē/', type: 'noun', definition: 'Speed in a given direction. Moving fast is useless if you are moving wrong.' }
        }
    );

    // --- Q1: MAR - SIMPLIFY & SCALE ---
    // Theme: Workflow, clean-up, preparing for Q2.

    // 1. Carousels (5)
    assets.push(
        {
            id: 'q1-mar-car-01', title: 'Simplicity Framework', month: 'Mar', quarter: 'Q1', theme: 'Simplify & Scale', type: 'Carousel', templateId: 'medalsocial_carousels', variantId: '3',
            data: { step_num: '01', title: 'Cut the Noise', desc: 'Remove every tool that doesn\'t directly drive revenue.', tip: 'Audit monthly.' }
        },
        {
            id: 'q1-mar-car-02', title: 'Scale Cover', month: 'Mar', quarter: 'Q1', theme: 'Simplify & Scale', type: 'Carousel', templateId: 'medalsocial_carousels', variantId: '1',
            data: { hook: 'SIMPLIFY TO SCALE', subhook: 'Complexity kills growth.', brand: 'Medal Social' }
        },
        {
            id: 'q1-mar-car-03', title: 'Complexity Problem', month: 'Mar', quarter: 'Q1', theme: 'Simplify & Scale', type: 'Carousel', templateId: 'medalsocial_carousels', variantId: '2',
            data: { problem: 'Tool Fatigue', stat: '12', context: 'Apps to post one blog', pain: 'Fragmentation slows you down.' }
        },
        {
            id: 'q1-mar-car-04', title: 'Simple vs Complex', month: 'Mar', quarter: 'Q1', theme: 'Simplify & Scale', type: 'Carousel', templateId: 'medalsocial_carousels', variantId: '4',
            data: { myth: 'More tools = better', reality: 'One tool = focus', context: 'Integration beats features.' }
        },
        {
            id: 'q1-mar-car-05', title: 'Simple CTA', month: 'Mar', quarter: 'Q1', theme: 'Simplify & Scale', type: 'Carousel', templateId: 'medalsocial_carousels', variantId: '5',
            data: { cta: 'Get Simple', website: 'medalsocial.com', subtext: 'One login. Total control.' }
        }
    );

    // 2. Infographics (2)
    assets.push(
        {
            id: 'q1-mar-info-01', title: 'Workflow Steps', month: 'Mar', quarter: 'Q1', theme: 'Simplify & Scale', type: 'Infographic', templateId: 'medalsocial_infographics', variantId: '4',
            data: { title: 'The Simplified Flow', step1: 'Ideate', step2: 'Create', step3: 'Distribute', step4: 'Measure', result: 'Zero Friction' }
        },
        {
            id: 'q1-mar-info-02', title: 'Fragmentation vs Unity', month: 'Mar', quarter: 'Q1', theme: 'Simplify & Scale', type: 'Infographic', templateId: 'medalsocial_infographics', variantId: '1',
            data: { col1: 'Siloed Apps', col2: 'Unified OS', row1_left: 'Login fatigue', row1_right: 'SSO Login', row2_left: 'Lost passwords', row2_right: 'Auto-sync', row3_left: 'Sync errors', row3_right: 'Clean UI', row4_left: 'Slow', row4_right: 'Fast' }
        }
    );

    // 3. Product Update (1) - REMOVED PROMO


    // 6. Human/Social Proof (2)
    assets.push(
        {
            id: 'q1-mar-hum-01', title: 'Hand-off', month: 'Mar', quarter: 'Q1', theme: 'Simplify & Scale', type: 'Human', templateId: 'medalsocial_human', variantId: '3',
            data: { human_step: 'I set the goal', ai_step: 'Medal executes', result: 'Done' }
        },
        {
            id: 'q1-mar-hum-02', title: 'Reviewer', month: 'Mar', quarter: 'Q1', theme: 'Simplify & Scale', type: 'Human', templateId: 'medalsocial_human', variantId: '4',
            data: { image: '', name: 'Verified User', status: 'VERIFIED', content: 'This workflow is clean, simple, and effective.' }
        }
    );

    // 7. Thought Leadership (3)
    assets.push(
        {
            id: 'q1-mar-lead-01', title: 'Complexity Graph', month: 'Mar', quarter: 'Q1', theme: 'Simplify & Scale', type: 'Leadership', templateId: 'medalsocial_leadership', variantId: '3',
            data: { title: 'Complexity vs Speed', label_y: 'Speed', label_x: 'Complexity', curve_label: 'Sweet Spot' }
        },
        {
            id: 'q1-mar-lead-02', title: 'Bold Statement', month: 'Mar', quarter: 'Q1', theme: 'Simplify & Scale', type: 'Leadership', templateId: 'medalsocial_leadership', variantId: '1',
            data: { statement: 'Complexity is laziness.', elaboration: 'It takes effort to make things simple.', author: 'Medal Social' }
        },
        {
            id: 'q1-mar-lead-03', title: 'Term: Focus', month: 'Mar', quarter: 'Q1', theme: 'Simplify & Scale', type: 'Leadership', templateId: 'medalsocial_leadership', variantId: '4',
            data: { term: 'Focus', pronunciation: '/ˈfōkəs/', type: 'noun', definition: 'The ability to ignore the trivial many to execute on the vital few.' }
        }
    );

    return assets;
};

export const campaign2026: CampaignAsset[] = generateAssets();
