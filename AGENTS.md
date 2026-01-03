# AI Agent Instructions - Housebets Brand OS

## Mandatory First Steps

Read these files before creating any templates:
1. `/lib/brand-data.ts` - Brand identity, colors, rules
2. `/lib/templates.tsx` - Template registry and examples
3. This file (AGENTS.md)

## Mission: Vibe Coding for Sports Betting

You're creating templates for **Housebets** - a modern sports betting platform. Every template must:
- Look premium and trustworthy
- Be bold and energetic (sports!)
- Maintain professionalism (gaming industry)
- Follow responsible gaming principles

## Brand Identity (Strict Rules)

### Visual System
- **Primary**: Deep Dark Teal (#0A1929)
- **Accent**: Electric Purple / Dynamic colors
- **Background**: Dark, premium aesthetic
- **Vibe**: Bold, modern, trustworthy

### Template Naming Convention
- **ID Format**: `housebets_category` (snake_case)
- **File Format**: `housebets-category.tsx` (kebab-case)
- **Example**: `housebets_wins` → file: `housebets-wins.tsx`

### Content Types
- Win celebrations
- Promotional offers
- Sports event highlights
- Betting tips
- Brand messaging

## Template Creation Workflow

### Step 1: Add Type Definition
File: `/lib/template-types.ts`
```typescript
export type TemplateKey =
  | 'housebets_wins'
  | 'housebets_your_new_template'  // ← Add here
```

### Step 2: Create Renderer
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
    <svg width="1080" height="1080">
      {/* Dark premium background */}
      <rect fill={colors.background.hex} width="1080" height="1080" />

      {/* Accent highlight */}
      <rect fill={accent} width="1080" height="10" y="0" />

      {/* Large, bold numbers for wins/odds */}
      <text
        fill="#FFFFFF"
        fontSize="144"
        fontWeight="bold"
        x="540"
        y="540"
        textAnchor="middle"
      >
        {values.amount}
      </text>
    </svg>
  );
}
```

### Step 3: Register Template
File: `/lib/templates.tsx`
```typescript
import { renderYourTemplate } from './templates/housebets-your-template';

templates.push({
  id: 'housebets_your_new_template',
  label: 'Template Name',
  category: 'Category',
  group: 'Social',
  variants: [{
    id: '1',
    label: 'Default',
    fields: [
      { id: 'amount', label: 'Win Amount', type: 'text' },
      { id: 'user', label: 'Username', type: 'text' }
    ],
    defaults: {
      amount: '$1,250',
      user: '@winner'
    }
  }],
  render: renderYourTemplate
});
```

## Design Principles

### ✅ ALWAYS DO

1. **Dark Premium Aesthetic**
   ```typescript
   // Background: Always dark
   <rect fill={VISUAL_SYSTEM.colors.background.hex} />

   // Text: High contrast white
   <text fill="#FFFFFF" />
   ```

2. **Prominent Numbers**
   - Win amounts: 120-180px font size
   - Odds: 96-144px font size
   - Bold weight
   - High visibility

3. **Dynamic Energy**
   - Use accent colors for excitement
   - Gradients for movement
   - Bold typography
   - Clear visual hierarchy

4. **Trust Signals**
   - Professional layouts
   - Clean typography
   - Accurate information display
   - Clear branding

### ❌ NEVER DO

1. **Don't Use Light Backgrounds**
   ```typescript
   // WRONG - Light colors are off-brand
   <rect fill="#FFFFFF" />

   // CORRECT - Dark premium look
   <rect fill="#0A1929" />
   ```

2. **Don't Make Odds/Numbers Small**
   - Users need to see them clearly
   - Make them the focal point
   - Use large, bold fonts

3. **Don't Forget Disclaimers**
   - Add "18+" when appropriate
   - Include "Gamble Responsibly"
   - Follow legal requirements

4. **Don't Encourage Excessive Betting**
   - Keep messaging responsible
   - Focus on entertainment
   - Avoid pressure tactics

## Content Categories & Patterns

### 1. Win Celebration Template
```typescript
<svg width="1080" height="1080">
  <rect fill="#0A1929" width="1080" height="1080" />

  {/* Celebratory gradient background */}
  <defs>
    <linearGradient id="winGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor={accent} />
      <stop offset="100%" stopColor="#0A1929" />
    </linearGradient>
  </defs>
  <rect fill="url(#winGrad)" opacity="0.3" />

  {/* Win amount - HUGE */}
  <text
    fill="#FFFFFF"
    fontSize="144"
    fontWeight="900"
    textAnchor="middle"
    x="540"
    y="450"
  >
    ${values.amount}
  </text>

  {/* Winner name */}
  <text fill={accent} fontSize="48" textAnchor="middle" x="540" y="600">
    {values.username} won!
  </text>

  {/* Sport/game */}
  <text fill="#FFFFFF" fontSize="32" opacity="0.7" textAnchor="middle" x="540" y="700">
    {values.sport}
  </text>
</svg>
```

### 2. Promotional Offer Template
```typescript
<svg width="1080" height="1080">
  <rect fill="#0A1929" />

  {/* Offer headline */}
  <text fill={accent} fontSize="96" fontWeight="bold">
    100% BONUS
  </text>

  {/* Terms */}
  <text fill="#FFFFFF" fontSize="36">
    Up to $500
  </text>

  {/* CTA */}
  <rect fill={accent} width="400" height="80" rx="40" />
  <text fill="#FFFFFF" fontSize="42" fontWeight="bold">
    CLAIM NOW
  </text>

  {/* Disclaimer */}
  <text fill="#FFFFFF" fontSize="18" opacity="0.5">
    18+ | T&Cs Apply | Gamble Responsibly
  </text>
</svg>
```

### 3. Event Highlight Template
```typescript
<svg width="1080" height="1920"> {/* Story format */}
  <rect fill="#0A1929" />

  {/* Teams */}
  <text fill="#FFFFFF" fontSize="64" fontWeight="bold">
    {values.team1} vs {values.team2}
  </text>

  {/* Odds */}
  <text fill={accent} fontSize="120" fontWeight="900">
    {values.odds}
  </text>

  {/* Date/Time */}
  <text fill="#FFFFFF" fontSize="36">
    {values.datetime}
  </text>

  {/* CTA */}
  <text fill={accent} fontSize="48" fontWeight="bold">
    BET NOW →
  </text>
</svg>
```

## Voice & Tone

### Copy Guidelines

✅ **Good Headlines**:
- "Big Win Alert!"
- "100% Welcome Bonus"
- "Game Day Specials"
- "Bet. Win. Repeat."

❌ **Bad Headlines**:
- "GET RICH QUICK!!!"
- "GUARANTEED WINS"
- "CAN'T LOSE"
- Anything misleading or pressuring

### Tone Characteristics

- **Confident**: "Place your bet"
- **Exciting**: "Game on!"
- **Professional**: "Terms apply"
- **Responsible**: "18+ | Gamble responsibly"

### Writing Rules

1. Be clear about odds and payouts
2. Use active language
3. Create excitement without pressure
4. Always include appropriate disclaimers
5. Keep it concise (sports are fast-paced)

## Responsible Gaming Requirements

### ALWAYS Include When Applicable:

**For Promotions**:
- "18+ only"
- "T&Cs Apply"
- "Gamble Responsibly"
- Link to help resources

**For Win Celebrations**:
- Actual user wins only (or clearly marked as examples)
- Don't exaggerate amounts

**For Betting Tips**:
- "For entertainment purposes"
- "Past performance ≠ future results"

## Template Testing Checklist

Before marking a template complete:

- [ ] Uses `housebets_` prefix
- [ ] Dark background (#0A1929)
- [ ] Numbers are large and prominent
- [ ] High contrast for readability
- [ ] Accent color used appropriately
- [ ] Includes disclaimers if needed
- [ ] Type added to `template-types.ts`
- [ ] No console.log statements
- [ ] Tested in gallery view
- [ ] Professional and trustworthy appearance

## Common Template Variants

### Win Amounts
- Small win: $50-$500
- Medium win: $500-$5,000
- Big win: $5,000+
- Adjust font sizes accordingly

### Sports Categories
- Football/Soccer
- Basketball
- Baseball
- Combat Sports
- Esports
- Horse Racing

### Promotion Types
- Welcome bonus
- Free bet
- Cashback
- Enhanced odds
- Special events

## Quick Reference

```typescript
// Brand Colors
VISUAL_SYSTEM.colors.background.hex  // #0A1929 (Dark Teal)
VISUAL_SYSTEM.colors.accent.hex      // Dynamic accent
VISUAL_SYSTEM.colors.text.hex        // #FFFFFF

// Standard Sizes
1080 x 1080   // Square post
1080 x 1920   // Story
1200 x 628    // Twitter card

// File Locations
/lib/brand-data.ts              // Brand source
/lib/templates.tsx              // Registry
/lib/template-types.ts          // Types
/lib/templates/housebets-*.tsx  // Your templates
```

## Key Differentiators

Housebets is NOT:
- A casino (focus: sports betting)
- Flashy/tacky (we're premium)
- Aggressive (we're confident, not pushy)

Housebets IS:
- Professional sports betting platform
- Modern and trustworthy
- Bold but responsible
- User-focused

## Brand Personality

Think of Housebets as:
- The knowledgeable friend who knows sports
- Professional but fun
- Confident but not cocky
- Exciting but trustworthy

## Remember

You're creating templates for a **licensed sports betting platform**. Every design should:
- Look premium and professional
- Be exciting but responsible
- Display information clearly
- Build trust with users
- Follow legal requirements

**Make it bold. Make it dark. Make it trustworthy.**
