# QiSpace — Mobile App Interface Design

## App Identity

**Name:** QiSpace  
**Tagline:** Feng Shui AI for a better flow  
**Platform:** iOS / Android (React Native / Expo)  
**Orientation:** Portrait only (9:16)

---

## Color Palette

| Token | Light Value | Dark Value | Use |
|---|---|---|---|
| `background` | `#F8F3EA` (Warm Ivory) | `#1A1C18` | Screen backgrounds |
| `surface` | `#EEEAE0` (Soft Linen) | `#252822` | Cards, sheets |
| `foreground` | `#263D35` (Deep Pine) | `#E8E4D9` | Primary text |
| `muted` | `#7A8C7F` (Sage Mist) | `#8A9A8E` | Secondary text, captions |
| `primary` | `#263D35` (Deep Pine) | `#BFD0C1` | Buttons, active states |
| `border` | `#D8D2C6` (Fog Gray) | `#3A3D36` | Dividers, card borders |
| `success` | `#4A8C6F` | `#5EAD87` | Completion, positive |
| `warning` | `#D8A94F` (Soft Gold) | `#D8A94F` | Highlights, scan markers |
| `error` | `#B05A4A` | `#D4705E` | Alerts |

---

## Typography

- **Display / Headings:** System serif or rounded sans (Georgia or SF Pro Rounded)
- **Body:** System sans-serif, 16px base, 1.5 line-height
- **Captions / Labels:** 12–13px, muted, uppercase tracking for section labels

---

## Screen List

1. **Onboarding** — Welcome flow (3 slides), app purpose, how to begin
2. **Home** — Welcome header, room readiness score, quick scan CTA, daily tip card, saved rooms list
3. **Room Scan** — Camera/panorama capture UI, room type selector, intention picker
4. **AR Guide** — Live camera overlay with floating action markers (Move/Remove/Replace/Include)
5. **Guidance Player** — Step-by-step recommendation cards, progress bar, rationale, before/after tips
6. **Profile** — Personal space intentions, saved rooms, preferences, tone setting

---

## Key User Flows

### Flow 1: First-time user
Onboarding Slide 1 → Slide 2 → Slide 3 → Home

### Flow 2: Scan a room
Home → Tap "Scan a Room" → Room Scan (select type + intention) → Tap "Begin Scan" → AR Guide (live overlay) → Tap "See My Plan" → Guidance Player

### Flow 3: Follow guidance
Guidance Player → Step 1 (Move sofa) → Step 2 (Add plant) → Step 3 (Remove lamp) → Completion screen → Back to Home

### Flow 4: Review profile
Home → Profile tab → View saved rooms → Tap a room → Guidance Player (resume)

---

## Screen Details

### Onboarding
- 3 slides with hero illustration, headline, and 1-sentence description
- Slide 1: "Your space shapes your energy" — introduce the concept
- Slide 2: "Scan any room in 360°" — show camera/AR concept
- Slide 3: "Follow your personal Feng Shui plan" — show guidance player concept
- CTA: "Begin Your Space Journey" → Home

### Home
- Top: greeting + QiSpace logo mark
- Room Readiness Score card (circular progress, 0–100 Chi score)
- "Scan a Room" primary CTA button
- Daily Feng Shui Tip card (scrollable)
- Saved Rooms list (horizontal scroll cards with room thumbnail, name, score)
- Bottom tab bar: Home, Scan, Guide, Profile

### Room Scan
- Full-screen camera preview (simulated)
- Panorama sweep indicator (arc progress at top)
- Room type selector: Living Room, Bedroom, Kitchen, Office, Other
- Intention selector: Calm & Rest, Focus & Clarity, Abundance, Connection
- "Begin AR Scan" button

### AR Guide
- Full-screen camera overlay
- Floating action chips: Move (blue), Remove (red), Include (green), Replace (amber)
- Animated energy flow path (golden line)
- Compass rose (top-left)
- Tap any chip to see brief rationale tooltip
- "See My Full Plan" CTA at bottom

### Guidance Player
- Progress bar at top (Step X of Y)
- Large action card: action type badge + headline + description
- "Why this matters" expandable section
- Illustration or icon for the action
- "Done — Next Step" and "Skip" buttons
- Completion screen with Chi score improvement

### Profile
- Avatar placeholder + name
- "My Spaces" section: saved rooms with Chi scores
- "My Intentions" section: active goals
- Settings: Notification preferences, Guidance tone (Gentle / Direct / Detailed)
- App version and About

---

## Navigation Structure

```
Tab Bar:
├── Home (house icon)
├── Scan (camera icon)  
├── Guide (leaf/compass icon)
└── Profile (person icon)

Modal Stacks:
├── Onboarding (shown once, full-screen modal)
├── AR Guide (pushed from Scan)
└── Guidance Player (pushed from Home or AR Guide)
```

---

## Design Principles

1. **Calm over complexity** — Show 3 recommendations at a time, never overwhelm
2. **Actionable clarity** — Every card has one clear action (Move, Remove, Include, Replace)
3. **Warm materiality** — Use ivory, sage, clay, and wood tones throughout
4. **Gentle guidance** — Use reassuring language: "Start with one calm corner"
5. **Spacious layout** — Generous padding, breathing room, no dense grids
