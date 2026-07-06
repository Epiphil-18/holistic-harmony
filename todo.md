# QiSpace — Project TODO

- [x] Apply QiSpace brand colors to theme.config.js
- [x] Update app.config.ts with app name, logo URL, and branding
- [x] Copy generated logo to all required asset locations
- [x] Add all tab icons to icon-symbol.tsx
- [x] Build Onboarding screen (3 slides, welcome flow)
- [x] Build Home screen (greeting, Chi score, scan CTA, daily tip, saved rooms)
- [x] Build Room Scan screen (camera UI, room type selector, intention picker)
- [x] Build AR Guide screen (camera overlay, floating action markers, energy path)
- [x] Build Guidance Player screen (step-by-step cards, progress, completion)
- [x] Build Profile screen (saved rooms, intentions, settings)
- [x] Wire tab navigation (Home, Scan, Guide, Profile)
- [x] Wire user flow: Onboarding → Home → Scan → AR Guide → Guidance Player
- [x] Add AsyncStorage persistence for onboarding seen state and saved rooms
- [x] Add sample Feng Shui guidance data (mock recommendations)
- [x] Polish animations and transitions

## AI Integration — Real Feng Shui Recommendations

- [x] Review server LLM capabilities and set up the API integration
- [x] Build image picker and camera integration for the Scan screen
- [x] Create server endpoint to process room photos and generate Feng Shui recommendations
- [x] Wire Scan screen to send images to the LLM and parse recommendations
- [x] Build a loading and result display flow in the Guidance Player
- [x] Test end-to-end AI flow and save checkpoint

## App Rename — QiSpace → QiSpace

- [x] Update app.config.ts with QiSpace name and branding
- [x] Generate new QiSpace logo and update all asset references
- [x] Update design.md to reference QiSpace
- [x] Update all code comments and branding references
- [x] Test build and save checkpoint


## Web Deployment — Convert Mobile App to Web

- [x] Adapt mobile screens for responsive web layout
- [x] Build web landing page with hero, features, and CTA
- [x] Create web-specific navigation and layout components
- [x] Test responsive design across desktop, tablet, mobile
- [x] Deploy to production with permanent domain
- [x] Configure custom domain and SSL certificate


## Data Cleanup — Remove Fake Knowledge & Placeholders

- [x] Remove hardcoded sample guidance steps and recommendations
- [x] Remove fake daily tips and Feng Shui knowledge placeholders
- [x] Remove sample Chi scores and fake room data (keep sample rooms structure only)
- [x] Update Home screen to show empty state when no real data exists
- [x] Update Guide screen to show empty state instead of sample guidance
- [x] Update AR Guide to only display real AI-generated recommendations
- [x] Update Guidance Player to handle real data only
- [x] Test all screens with empty/real data states


## Camera & Panorama Capture — Mobile Testing

- [x] Implement camera access with expo-camera module
- [x] Add panorama/360 video capture UI in Scan screen
- [x] Build panorama stitching or video recording from camera
- [x] Test camera permissions on iOS and Android
- [ ] Push code to GitHub repository
- [ ] Generate Expo Go QR code for device testing

## Animated Splash Screen — Balance Energy Flow

- [x] Create AnimatedSplashScreen component with Balance Energy Flow animations
- [x] Integrate splash screen into app/_layout.tsx
- [x] Test splash screen animation sequence on mobile and web
- [x] Verify splash screen displays on app launch and transitions smoothly to onboarding/home

## Logo Design — HH Monogram with Golden Circle

- [x] Generate Holistic Harmony logo with golden circle border and HH monogram
- [x] Add watermark effect at 30% opacity for subtle branding
- [x] Optimize logo for app icon, splash screen, and web favicon
- [x] Update app.config.ts with new logo URL
- [x] Verify logo displays correctly across all platforms

## Bug Fixes — tRPC Integration

- [x] Fix tRPC context error by wrapping app with trpc.Provider and QueryClientProvider
- [x] Initialize tRPC client and QueryClient in root layout
- [x] Verify Scan screen can now use tRPC mutations

## Bug Fixes — Onboarding Navigation

- [x] Fix onboarding skip/complete not navigating to home screen
- [x] Add delay after AsyncStorage.setItem to ensure sync before navigation
- [x] Test onboarding flow end-to-end

## Branding — HH Watermark on Home Screen

- [x] Add HH monogram as 30% opacity watermark to home screen background
- [x] Position watermark centered behind all content
- [x] Ensure watermark doesn't interfere with user interactions (pointerEvents: none)
- [x] Test watermark renders correctly with theme colors

## Bug Fixes — Scan Screen Missing Camera/Upload UI

- [x] Fix missing React imports (useState, useRef, useEffect) in Scan screen
- [x] Restore camera and gallery upload functionality
- [x] Verify all capture buttons render correctly
- [x] Test Scan flow end-to-end
