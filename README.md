# Eleven Fantasy - Home Page UI

A modern fantasy football application built with Next.js 13, implementing the Eleven Fantasy home page and core navigation screens.

## 🛠️ Technology Stack

- **Framework:** Next.js 13.5.1 (App Router)
- **Language:** TypeScript 5.2.2
- **Styling:** Tailwind CSS 3.3.3
- **UI Components:** shadcn/ui with Radix UI primitives
- **Icons:** Lucide React
- **State Management:** React Hooks

## 📂 Project Structure

```
eleven_fantasy/
├── app/
│   ├── home/          # Main dashboard page
│   ├── matches/       # Match schedule and details
│   ├── leaderboard/   # Rankings and standings
│   ├── profile/       # User profile
│   └── splash/        # Splash screen
├── components/
│   ├── ui/            # Reusable UI components (shadcn/ui)
│   └── bottom-nav.tsx # Bottom navigation bar
└── public/
    └── assets/        # Team logos and images
```

## 🎨 Implementation Details

### Design Approach

- **Component-First Architecture:** Built with reusable, modular components following shadcn/ui patterns
- **Responsive Design:** Mobile-first approach with Tailwind's responsive utilities
- **Type Safety:** Full TypeScript implementation for better developer experience

### Key Features Implemented

1. **Splash Screen** - Animated welcome screen with logo and auto-navigation
2. **Home Page** - Hero section, upcoming matches with team icons, player of the week banner
3. **Matches Page** - Matchweek selector, grouped match listings by date
4. **Bottom Navigation** - Persistent navigation across all screens

### Styling Patterns

- Custom gradient classes for brand colors (`fantasy-gradient`)
- Consistent spacing and border radius using Tailwind utilities
- Icon-based match displays with emoji team indicators
- Card-based layouts with rounded corners and shadows

### Component Highlights

- **Dynamic Match Lists:** Mapped arrays with team data, icons, and timings
- **Image Optimization:** Next.js Image component for logos and banners
- **Navigation:** Client-side routing with Next.js App Router

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit `http://localhost:3000` to view the application.

## 📋 What Was Delivered

✅ Clean component structure with separation of concerns  
✅ Accurate implementation of Figma designs  
✅ Responsive layouts optimized for mobile  
✅ Consistent styling with Tailwind CSS  
✅ Type-safe TypeScript implementation  
✅ Reusable UI components from shadcn/ui library

## � Challenges Faced

During development, I encountered a few challenges with assets from the Figma design:

- **Logo Export Issues:** Some logos and images from Figma were not exporting properly, requiring manual adjustments and alternative sourcing
- **Inconsistent Logo Sizes:** The club logos had varying dimensions and aspect ratios, making it difficult to maintain consistent visual alignment in match listings
- **Solution:** Implemented color-coded emoji team indicators (🔴🔵⚫⚪) as a clean, uniform alternative that maintains visual consistency while still representing each team distinctively

## �📝 Notes

- All UI components are client-side rendered using `"use client"` directive
- Team logos use emoji placeholders with actual logo images in public/assets
- Navigation uses Next.js `useRouter` for client-side transitions
- Matches and leaderboard pages include mock data for demonstration

---

**Design Reference:** [Figma Prototype](https://www.figma.com/proto/OyLbMOFYgBTw3sfDIPWHWv?node-id=24-563&starting-point-node-id=1:2&locale=en)
