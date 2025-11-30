# Design Guidelines: Mini-Games Web Application

## Design Approach

**Reference-Based Approach**: Drawing inspiration from modern gaming interfaces (Duolingo's playful engagement, arcade.ly's retro-modern aesthetic, and mobile game polish) combined with classic Simon Says visual language. The design balances nostalgic gaming elements with contemporary UX patterns.

**Core Principle**: Create an immersive, playful gaming experience that feels polished and responsive while maintaining excellent accessibility.

---

## Typography System

**Primary Font**: 'Press Start 2P' (Google Fonts) for headings and game UI - evokes retro gaming
**Secondary Font**: 'Inter' (Google Fonts) for body text, scores, instructions - ensures readability

**Hierarchy**:
- Game Title/Logo: text-4xl to text-6xl, font-bold, tracking-tight
- Level/Score Display: text-3xl to text-5xl, font-bold, tabular-nums
- Button/CTA Text: text-lg to text-xl, font-semibold, uppercase
- Body/Instructions: text-base to text-lg, font-normal, leading-relaxed
- Status Messages: text-sm to text-base, font-medium

---

## Layout & Spacing System

**Spacing Units**: Use Tailwind units of **2, 4, 6, 8, 12, 16** for consistent rhythm
- Component padding: p-4, p-6, p-8
- Section spacing: gap-6, gap-8, gap-12
- Margins: m-4, m-6, m-8, m-12

**Container Strategy**:
- Landing page: max-w-7xl mx-auto
- Game shell: max-w-5xl mx-auto
- Game board: Square aspect ratio, max-w-2xl centered
- Scoreboard: max-w-4xl mx-auto

---

## Component Library

### Landing Page Components

**Hero Section** (60vh minimum):
- Large hero image showing gameplay preview or abstract gaming graphics
- Centered headline with game title using Press Start 2P
- Tagline underneath in Inter
- Primary CTA button with backdrop-blur-md bg-opacity-90 treatment
- Secondary navigation links below

**Game Cards Grid** (3-column on desktop, 1-column mobile):
- Card layout: rounded-2xl, p-8, hover:scale-105 transition
- Game icon/preview at top (aspect-square)
- Game title: text-2xl font-bold
- Description: text-base, 2-3 lines max
- "Play Now" button at bottom
- Use gap-8 between cards

**Features Section** (2-column layout):
- Icon + feature pairs
- Icons: 4rem size from Heroicons
- Feature text: text-lg leading-relaxed

### Game Shell Components

**Header**:
- Fixed top navigation, h-16 to h-20
- Logo left (Press Start 2P font), navigation center, settings right
- Responsive: hamburger menu on mobile
- Subtle shadow or border-b

**Game Container**:
- Center-aligned game board
- Simon pad layout: 2x2 grid with gap-4
- Each pad: aspect-square, rounded-3xl
- Pad sizes: Responsive from 120px to 200px per pad
- Control panel below: flex row on desktop, column on mobile

**Control Panel**:
- Mode toggles (Normal/Strict): Toggle switches with labels
- Settings icons: Volume, High-contrast, Reduced-motion
- Start/Reset buttons: Large, prominent, w-full on mobile
- Space with gap-4 to gap-6

**Score Display Board**:
- Grid layout showing: Current Level | Best Score | Current Score
- Each metric in own card with p-6, rounded-xl
- Large tabular numbers (text-4xl)
- Labels underneath (text-sm uppercase tracking-wide)
- Arrange in row on desktop, stack on mobile

**Status Messages**:
- Fixed position banner or toast-style
- aria-live region for screen readers
- Slide-in animation from top
- Dismiss after 3-4 seconds
- p-4, rounded-lg, max-w-md

**Footer**:
- Minimal height (h-16)
- Links to Scoreboard, About, GitHub
- Social icons if applicable
- Sticky or static based on page content

### Scoreboard Page

**Leaderboard Table**:
- Clean table design with alternating row treatment
- Columns: Rank | Player Name | Score | Date
- Top 3 highlighted with subtle distinction
- Current user row emphasized if logged in
- Responsive: Card layout on mobile instead of table
- Use p-4 for cells, gap-2 between rows

### Accessibility Components

**Keyboard Focus Indicators**:
- ring-4 ring-offset-2 on focus
- Clear, thick outlines around interactive elements

**High-Contrast Mode**:
- Stronger borders, bolder text
- Increased pad border thickness

**Reduced Motion**:
- Disable scale, rotate, complex transitions
- Keep only fade/opacity changes

---

## Interaction & Animation Guidelines

**Pad States**:
- Default: Subtle shadow
- Hover: scale-105, shadow-lg (disabled in reduced-motion)
- Active/Playing: Brightness increase, scale-110 pulse
- Disabled: Opacity-50, cursor-not-allowed

**Button Interactions**:
- Primary CTA: px-8 py-4, rounded-xl, font-semibold, transition-all
- Hover: scale-105 transform
- Active: scale-95 transform
- Blurred background for buttons on images

**Transitions**:
- Use transition-all duration-200 ease-in-out for most elements
- Pad animations: duration-300 for sequence playback
- Page transitions: duration-150
- **Keep animations minimal** - only where they enhance gameplay feedback

---

## Images

**Hero Image**: Large, vibrant gaming-themed abstract background or gameplay screenshot. Full-width, 60-80vh height, with gradient overlay for text readability. Position: Background of hero section with centered content overlay.

**Game Card Previews**: Square aspect ratio thumbnails showing game states or icons. Each card gets a unique preview image. 300x300px minimum.

**Optional**: Background patterns or textures for game shell (subtle, not distracting).

---

## Responsive Breakpoints

- Mobile: < 640px - Single column, stacked layout, full-width pads
- Tablet: 640px - 1024px - 2-column grids, comfortable spacing
- Desktop: > 1024px - 3-column grids, larger game board, side-by-side layouts

**Mobile-First Priorities**:
- Touch-friendly pad sizes (minimum 100px)
- Bottom-sheet style controls
- Simplified navigation
- Larger text for readability

---

## Key UX Patterns

**Game Flow**:
1. Landing → Game Selection → Game Shell → Gameplay → Results → Scoreboard
2. Clear breadcrumb or back navigation
3. Persistent "Exit Game" option during play

**Feedback Loops**:
- Immediate visual + audio response to pad taps
- Status messages for game events (Level Up, Mistake, New High Score)
- Celebration animations for achievements
- Clear error states with recovery instructions

**Progressive Enhancement**:
- Core game works without JavaScript animations
- Keyboard navigation fully functional
- Screen reader announcements for all state changes
- Graceful degradation for older browsers