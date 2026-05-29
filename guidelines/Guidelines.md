# Campus Wallet — Design Guidelines

## Aesthetic Stance

**Professional Fintech Platform** — Clean, minimal, enterprise-level payment system for college campuses. Inspired by Stripe, Razorpay, and modern SaaS dashboards. Emphasizes clarity, security, and usability over decorative elements. No 3D effects, no cartoon illustrations, no excessive gradients.

## Typography

- **Display (headings)**: Poppins — modern, geometric sans-serif for bold headlines
- **UI/Body**: Inter — clean, readable sans-serif for UI elements and body text
- **Data/Mono**: JetBrains Mono — for technical data and code snippets

## Color Palette

### Primary Colors
- Background Base: `#0a0e27` — deep navy
- Background Gradient: `from-[#0a0e27] via-[#1a1f3a] to-[#0f1629]`
- Card Surface: `rgba(255, 255, 255, 0.07)` — ultra-frosted glass effect
- Primary Gradient: `#4f46e5 → #7c3aed` — indigo to purple (trust & authority)
- Accent Gradient: `#06b6d4 → #3b82f6` — cyan to blue (financial clarity)
- Tertiary: `#8b5cf6 → #ec4899` — purple to pink (energy)
- Text Primary: `#FFFFFF` — pure white
- Text Secondary: `#9CA3AF` — soft gray
- Accent Cyan: `#06b6d4` — financial highlight color

### Functional Colors
- Success: `#10b981`
- Error: `#ef4444`
- Warning: `#f59e0b`
- Info: `#6C63FF`

### Glassmorphism
- Card Background: `rgba(255, 255, 255, 0.07)`
- Border: `rgba(255, 255, 255, 0.1)`
- Backdrop Blur: `2xl` (24px)
- Enhanced depth with double-layered blur effects

## Branding Guidelines

### Logo & Identity
- **Icon**: Wallet symbol in gradient circle
- **Colors**: Indigo-to-purple gradient background
- **Size**: 56px × 56px (desktop), 48px × 48px (mobile)
- **Rounding**: `rounded-2xl` (desktop), `rounded-xl` (mobile)
- **Shadow**: Glow effect matching brand color
- **Name**: "Campus Wallet" in bold white
- **Tagline**: "Secure Campus Payments" in cyan-400

### Trust & Security Messaging
- "Bank-Level Security" with 256-bit encryption badge
- Security shield icon always green (#10b981)
- "All systems operational" status badge at bottom
- Terms of Service and Privacy Policy links always accessible
- Encryption notice below form

## Layout Principles

### Login Page - Split Screen
- **Desktop (lg+)**: 50/50 grid layout
  - **Left side**: Branding, features, decorative payment cards
  - **Right side**: Centered login card (max-width: 448px)
- **Mobile**: Full-width single column
  - Logo appears above card
  - Features section hidden
  - Payment cards hidden

### Left Panel Content Structure
1. Logo and brand (top)
2. Value proposition paragraph
3. Three feature cards with icons
4. Decorative payment card stack (bottom)

### Right Panel Content Structure
1. Welcome heading
2. Email input with Mail icon
3. Password input with Lock icon and show/hide toggle
4. Remember me + Forgot password row
5. Primary login CTA with arrow
6. Divider with "New to Campus Wallet?"
7. Create account secondary button
8. Security badge
9. Terms & Privacy footer

### Spacing
- Main card padding: 32px (sm), 40px (desktop)
- Form field spacing: 20px (gap-5)
- Section margins: 32px (mb-8)
- Input padding: 16px vertical, 48px left (with icon), 16px right
- Feature card gaps: 24px (space-y-6)
- Icon-to-text gap: 16px (gap-4)
- Logo-to-text gap: 16px (gap-4)
- Container padding: 16px (mobile), 48px (tablet), 64px (desktop)

## Component Patterns

### Glassmorphic Cards
- Background: `bg-white/[0.07]`
- Border: `border-white/10`
- Backdrop blur: `backdrop-blur-2xl`
- Rounded corners: `rounded-3xl` (24px for main cards)
- Shadow: `shadow-2xl`

### Feature Cards (Left Panel)
- Background: Gradient with 20% opacity
- Border: Matching gradient at 30% opacity
- Size: `w-12 h-12` (48px)
- Rounded: `rounded-xl`
- Hover: Scale 110% transform
- Icons: 24px, colored to match gradient

### Input Fields
- Background: `bg-white/5`
- Border: `border-white/10`
- Focus ring: `ring-2 ring-cyan-400/50`
- Focus border: `border-cyan-400`
- Icons: Left-aligned at 16px from edge, change to cyan on focus
- Padding: `pl-12 pr-4 py-4` (16px vertical for premium feel)
- Rounded: `rounded-xl` (12px)
- Placeholder: `text-gray-500`

### Buttons

#### Primary (Gradient Login Button)
- Background: `bg-gradient-to-r from-[#4f46e5] via-[#7c3aed] to-[#06b6d4]`
- Hover: Glow shadow (`shadow-lg shadow-[#4f46e5]/50`)
- Transform: Scale 102% on hover, 98% on active
- Padding: `py-4` (16px for prominent CTA)
- Rounded: `rounded-xl`
- Font: Semibold
- Includes arrow icon with slide animation on hover

#### Secondary (Glass)
- Background: `bg-white/5`
- Border: `border-white/10`
- Hover: `bg-white/10`
- Transition: Smooth 200ms

### Typography Hierarchy
- H1 (Page title): `text-5xl font-bold`
- H2 (Card title): `text-3xl font-bold`
- H3 (Section): `text-xl font-semibold`
- Body: `text-base`
- Caption: `text-sm text-gray-400`

## Animations & Interactions

### Hover States
- Buttons: Scale transform (1.02x) + glow shadow
- Inputs: Border color change + icon color change
- Social buttons: Background opacity increase

### Focus States
- 2px ring with primary color at 50% opacity
- Border color changes to primary
- Smooth transitions (200ms)

### Micro-interactions
- Input icons change color on focus
- Password toggle smooth transition
- Button press feedback (scale 0.98)
- Form validation with smooth error states

## Background Effects

### Animated Floating Blur Circles
- Large gradient circles (400px - 600px)
- Heavy blur (100px - 140px)
- Low opacity (10% - 20%)
- Positioned at corners and center
- Pulse animation with staggered delays (1s, 2s intervals)
- Colors: Indigo/purple, cyan/blue, purple/pink gradients

### Payment Card Decorative Elements
- Two overlapping card designs (256px × 160px)
- 3D rotation effect: -5deg and 3deg
- Gradient backgrounds matching brand colors
- Semi-transparent chip and logo elements
- Shadow with color glow matching card gradient
- Hover: Rotate to 0deg for interaction feedback
- Display: Student ID card and Balance card concepts

### Status Indicators
- Bottom fixed badge with "All systems operational"
- Pulsing green dot animation
- Glassmorphic background
- Only visible on desktop (sm:block)

## Responsive Design

### Desktop (1024px+)
- Split-screen grid (lg:grid-cols-2)
- Left panel: Features + payment cards visible
- Right panel: Login card centered with max-w-md
- Background animations: All visible
- Status badge: Visible at bottom
- Padding: 48-64px per side

### Tablet (768px - 1023px)
- Still hidden left panel (lg: breakpoint)
- Full-width login card
- Mobile logo shown
- Reduced padding: 32px
- Background animations: All visible

### Mobile (< 768px)
- Single column layout
- Left panel completely hidden
- Mobile logo at top center
- Login card full-width with side padding (24px)
- Form elements stack naturally
- Reduced vertical spacing
- Status badge: Hidden
- Payment cards: Hidden
- Feature cards: Hidden

## Accessibility

- AA contrast ratios maintained
- Focus indicators on all interactive elements
- Keyboard navigation support
- Screen reader labels on form fields
- Error states with clear messaging
- Touch targets minimum 44x44px

## Iconography & Visual Language

### Payment & Security Icons
- **Wallet**: Primary brand icon (logo, CTAs)
- **Shield**: Security badges and trust indicators
- **CreditCard**: Payment methods and card visuals
- **Lock**: Password fields and secure actions
- **Smartphone**: Mobile payment and QR features
- **TrendingUp**: Analytics and spending insights
- All icons: Lucide React library
- Sizes: 16px (small), 20px (standard), 24px (feature cards), 28px+ (heroes)

### Fintech Color Coding
- **Indigo/Purple** (`#4f46e5` → `#7c3aed`): Primary actions, trust, authority
- **Cyan/Blue** (`#06b6d4` → `#3b82f6`): Financial data, balance, clarity
- **Green** (`#10b981`): Success, positive transactions, security status
- **Red/Pink** (`#ef4444`, `#ec4899`): Alerts, negative balance, important actions

## Craft Details

- Smooth rounded corners throughout (12-24px)
- Consistent border opacity (10%)
- Triple-gradient transitions on primary CTAs
- Multi-layer frosted glass aesthetic with backdrop-blur-2xl
- Proper z-index layering (background: 0, content: 10, modals: 20)
- Professional empty states with payment illustrations
- Loading states with skeleton screens
- Form validation with inline feedback
- Micro-animations on all interactive elements
- Payment cards with realistic 3D depth
- Security badges always visible
- Staggered pulse animations for ambient life
