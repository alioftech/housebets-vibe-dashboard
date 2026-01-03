# Housebets - Brand OS

**AI-Driven Template Generation for Sports Betting Platform**

## Project Overview

This is a Next.js 16 application for creating on-brand marketing assets for **Housebets**, a modern sports betting platform with a clean, bold aesthetic.

### Purpose
- Generate branded marketing materials, social content, and promotional assets
- Maintain brand consistency across all touchpoints
- Enable rapid template discovery and creation by AI assistants

## Tech Stack

- **Framework**: Next.js 16.0.10 (App Router)
- **UI**: React 19.2.0, TypeScript 5.9.3
- **Styling**: Tailwind CSS 4.1.18
- **Animation**: Framer Motion 12.23.26
- **Icons**: Lucide React
- **Package Manager**: pnpm

## Brand Identity

**Name**: Housebets
**Industry**: Sports Betting / Gaming
**Colors**:
- **Primary**: Deep Dark Teal (#0A1929)
- **Accent**: Electric Purple / Bold highlights
- **Background**: Dark, premium aesthetic

**Tone**: Bold, confident, energetic yet trustworthy

## Project Structure

```
Housebets/
├── app/                       # Next.js App Router
│   ├── (dashboard)/          # Dashboard routes
│   │   ├── gallery/          # Template gallery & export
│   │   └── page.tsx          # Dashboard home
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── ui/                   # Reusable UI components
│   │   ├── Sidebar.tsx       # Navigation sidebar
│   │   ├── AssetCard.tsx     # Template preview cards
│   │   └── Button.tsx        # Button component
│   └── templates/            # Template UI components
├── lib/
│   ├── brand-data.ts         # BRAND CORE (mission, colors, identity)
│   ├── brands.ts             # Brand configuration
│   ├── brand-context.tsx     # Brand state management
│   ├── template-types.ts     # Template type definitions
│   ├── templates.tsx         # Template registry
│   └── templates/            # Template rendering functions
│       ├── housebets-wins.tsx
│       ├── housebets-social.tsx
│       └── ...               # More templates
└── public/                    # Static assets (logos, icons)
```

## For AI Assistants: How to Work with This Codebase

### 1. **Understanding the Brand**

Start here: `/lib/brand-data.ts`

This file contains:
- `BRAND_CORE`: Mission, vision, promise, values
- `VISUAL_SYSTEM`: Colors, typography, design tokens
- Brand rules and personality

**Key Brand Characteristics**:
- **Premium & Bold**: Dark backgrounds, vibrant accents
- **Sports-Focused**: Dynamic, energetic, competitive
- **Trustworthy**: Professional, secure, reliable

### 2. **Template Discovery**

Templates are defined in: `/lib/templates.tsx`

Template categories:
- **Social Media**: Instagram posts, stories, Twitter graphics
- **Promotions**: Bonus offers, special events
- **Wins**: User win celebrations, big payouts
- **Educational**: How-to guides, betting tips
- **Brand**: About, values, company messaging

Each template structure:
```typescript
{
  id: 'housebets_category',
  label: 'Template Name',
  category: 'Category',
  group: 'Group',
  variants: [
    {
      id: '1',
      label: 'Variant Name',
      fields: [
        { id: 'field', label: 'Label', type: 'text' }
      ],
      defaults: { field: 'default value' }
    }
  ],
  render: (values, accent, variantId) => { /* Render logic */ }
}
```

### 3. **Creating New Templates**

#### Step 1: Define Template Type
File: `/lib/template-types.ts`
```typescript
export type TemplateKey =
  | 'housebets_wins'
  | 'housebets_your_new_template'  // Add new template ID
  | ...
```

#### Step 2: Create Template Renderer
File: `/lib/templates/housebets-your-template.tsx`
```typescript
import { VISUAL_SYSTEM } from '../brand-data';

export function renderYourTemplate(
  values: Record<string, string>,
  accent: string,
  variantId: string
) {
  const colors = VISUAL_SYSTEM.colors;

  return (
    <svg width="1080" height="1080" xmlns="http://www.w3.org/2000/svg">
      {/* Dark premium background */}
      <rect width="1080" height="1080" fill={colors.background.hex} />

      {/* Accent color for highlights */}
      <rect y="500" width="1080" height="10" fill={accent} />

      {/* Your template content */}
      <text
        x="540"
        y="540"
        fontSize="72"
        fill="#FFFFFF"
        textAnchor="middle"
      >
        {values.title || 'Default Title'}
      </text>
    </svg>
  );
}
```

#### Step 3: Register in Template Registry
File: `/lib/templates.tsx`
```typescript
import { renderYourTemplate } from './templates/housebets-your-template';

templates.push({
  id: 'housebets_your_new_template',
  label: 'Your Template Name',
  category: 'Social',
  group: 'Social',
  variants: [
    {
      id: '1',
      label: 'Default Layout',
      fields: [
        { id: 'title', label: 'Title', type: 'text' },
        { id: 'subtitle', label: 'Subtitle', type: 'text' }
      ],
      defaults: {
        title: 'Win Big',
        subtitle: 'with Housebets'
      }
    }
  ],
  render: renderYourTemplate
});
```

### 4. **Design System**

**Color Palette**:
```typescript
primary: Deep Dark Teal (#0A1929)
accent: Electric Purple / Dynamic
background: Dark (#0A1929)
text: White (#FFFFFF)
```

**Typography**:
- **Headlines**: Bold, impact-driven fonts
- **Body**: Clean, readable sans-serif
- **Numbers**: Large, prominent (for odds, winnings)

**Visual Style**:
- Dark premium aesthetic
- High contrast text
- Dynamic gradients for energy
- Clean, modern UI

### 5. **Template Best Practices**

✅ **DO**:
- Use dark backgrounds (premium feel)
- Highlight numbers prominently (odds, winnings, bonuses)
- Include clear CTAs
- Use sports-related imagery when relevant
- Keep copy short and punchy
- Follow `housebets_` naming convention

✅ **Sports Betting Specific**:
- Display odds clearly and prominently
- Show potential winnings
- Use countdown timers for events
- Include responsible gaming messages when appropriate
- Highlight user wins (social proof)

❌ **DON'T**:
- Use light/pastel colors (off-brand)
- Overcomplicate layouts
- Make text too small to read
- Forget legal/responsible gaming disclaimers
- Use stock photos that don't match brand tone

### 6. **Common Template Types**

**Win Celebration**:
```typescript
// Template shows:
- User name/handle
- Win amount (large, prominent)
- Sport/game type
- Celebratory visual elements
- Housebets branding
```

**Promotion/Bonus**:
```typescript
// Template shows:
- Offer headline ("100% Bonus")
- Terms (clear, readable)
- CTA ("Claim Now")
- Expiration/urgency element
- Brand colors
```

**Event Highlight**:
```typescript
// Template shows:
- Teams/competitors
- Odds
- Event date/time
- "Bet Now" CTA
- Dynamic sports imagery
```

### 7. **Working with Brand Context**

```typescript
import { useBrand } from '@/lib/brand-context';

const { activeBrand } = useBrand();
// Access: activeBrand.colors.accent
```

### 8. **Gallery & Export**

Location: `/app/(dashboard)/gallery/page.tsx`

Features:
- Browse all templates
- Filter by category
- Preview with custom data
- Export as PNG
- Copy SVG to Figma
- URL state for sharing

## Development

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Lint code
pnpm lint
```

## AI Assistant Guidelines

### When Creating Templates:

**"Create a win celebration template"**:
1. Large, prominent win amount
2. User name/identifier
3. Sport/game context
4. Celebratory colors/effects
5. Housebets branding

**"Create a promotional offer"**:
1. Bold headline (offer)
2. Clear terms
3. Strong CTA
4. Sense of urgency
5. Trustworthy, professional design

**"Create a sports event template"**:
1. Team names/logos
2. Odds prominently displayed
3. Event date/time
4. "Place Bet" CTA
5. Dynamic, energetic feel

### Content Guidelines

**Tone of Voice**:
- Confident but not arrogant
- Exciting but responsible
- Professional yet approachable
- Action-oriented

**Copy Best Practices**:
- Use active verbs ("Win", "Bet", "Claim")
- Keep it short (5-7 words for headlines)
- Create urgency without pressure
- Always include responsible gaming message for promotions

**Numbers**:
- Make them BIG and readable
- Use currency symbols clearly
- Format odds consistently
- Highlight potential winnings

## Key Files Reference

| File | Purpose | Update Frequency |
|------|---------|------------------|
| `lib/brand-data.ts` | Brand identity, colors, rules | Rarely |
| `lib/templates.tsx` | Template registry | Often (new templates) |
| `lib/template-types.ts` | TypeScript definitions | With new templates |
| `lib/templates/housebets-*.tsx` | Template renderers | Often (variants, fixes) |

## Responsible Gaming

When creating templates related to promotions or betting:
- Include "18+ only" where applicable
- Add "Gamble Responsibly" messaging
- Follow local advertising regulations
- Don't encourage excessive betting
- Make terms and conditions clear

## Vibe Coding Philosophy

This codebase is optimized for **AI-driven creation**:

1. **Clear Structure**: Easy to navigate and discover patterns
2. **Centralized Brand**: Single source of truth (`brand-data.ts`)
3. **Modular Templates**: Each template is self-contained
4. **Consistent Patterns**: Follow one, create many
5. **Type-Safe**: TypeScript prevents errors

**Goal**: An AI should be able to create a professional, on-brand sports betting template by understanding the existing patterns and brand guidelines.

## Quick Brand Reference

**Visual**: Dark, premium, bold
**Tone**: Confident, exciting, trustworthy
**Colors**: Dark Teal + Electric accents
**Focus**: Sports, wins, promotions, user engagement
**Vibe**: Modern sportsbook with premium feel
