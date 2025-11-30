# Mini-Games Web Application

## Overview

A full-stack mini-games web application featuring classic memory games like Simon Says. The application provides an accessible, polished gaming experience with real-time leaderboards, keyboard controls, and comprehensive accessibility features. Built with React on the frontend and Express on the backend, the system supports multiple game modes, persistent scoring, and customizable user preferences.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing (landing page, game page, scoreboard, 404)

**UI Component Library**
- shadcn/ui components built on Radix UI primitives for accessible, headless components
- Tailwind CSS for utility-first styling with custom design tokens
- Class Variance Authority (CVA) for component variant management
- Custom color scheme supporting both light and dark themes with CSS variables

**State Management**
- React hooks (useState, useEffect, useRef, useCallback) for local component state
- TanStack Query (React Query) for server state management and data fetching
- localStorage for persisting user preferences (sound settings, player name, theme, accessibility options)
- Custom hooks (useSimonGame, useToast, useIsMobile) for reusable game logic

**Game Logic**
- Pure TypeScript functions for sequence generation and score calculation
- WebAudio API for generating distinct tones per color pad (green: 329.63Hz, red: 261.63Hz, yellow: 220Hz, blue: 164.81Hz)
- Support for Normal mode (retry same level on mistake) and Strict mode (restart from level 1)
- Keyboard controls mapping keys 1-4 to game pads with ARIA attributes and focus management

**Accessibility Features**
- High contrast mode toggle for visual accessibility
- Reduced motion option respecting prefers-reduced-motion media query
- ARIA live regions for status announcements
- Keyboard navigation with visible focus indicators
- Semantic HTML and proper heading hierarchy

**Design System**
- Press Start 2P font for retro gaming aesthetic (headings, game UI)
- Inter font for readability (body text, scores, instructions)
- Consistent spacing units (2, 4, 6, 8, 12, 16) from Tailwind
- Component-based layout with max-width containers for responsive design

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for RESTful API endpoints
- HTTP server for handling both API requests and static file serving
- Middleware for JSON parsing, URL encoding, and request logging

**API Endpoints**
- `GET /api/games` - Returns available games with metadata
- `GET /api/games/:id` - Fetches specific game details
- `GET /api/scores?gameId=X&limit=Y` - Returns top scores with ranking (1-100 limit)
- `POST /api/scores` - Accepts score submissions with validation

**Data Layer**
- PostgreSQL database with Drizzle ORM for persistent storage
- Neon serverless PostgreSQL driver for database connections
- Schema definitions with Drizzle ORM for type-safe queries
- Zod schemas for input validation and type safety
- UUID generation for unique identifiers

**Data Models**
- Users: id, username, password (prepared for future authentication)
- Scores: id, gameId, playerName, score, level, timestamp
- Games: Static array of game metadata (id, name, description, difficulty, availability)

**Build & Deployment**
- esbuild for server-side bundling with selective dependency bundling
- Vite for client-side bundling
- Development mode with HMR via Vite middleware integration
- Production mode serving pre-built static assets

### Database Schema

```sql
-- Scores table for persistent leaderboard
CREATE TABLE scores (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id TEXT NOT NULL,
  player_name TEXT NOT NULL,
  score INTEGER NOT NULL,
  level INTEGER NOT NULL,
  timestamp TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Users table (for future authentication)
CREATE TABLE users (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL
);
```

### External Dependencies

**Core Framework Dependencies**
- **React ecosystem**: react, react-dom for UI rendering
- **Routing**: wouter for lightweight client-side routing
- **State management**: @tanstack/react-query for server state synchronization

**UI Component Libraries**
- **Radix UI**: Complete set of accessible headless components (@radix-ui/react-*)
- **shadcn/ui**: Pre-built component implementations using Radix primitives
- **Styling**: tailwindcss, autoprefixer, postcss for utility-first CSS

**Database & ORM**
- **Drizzle ORM**: Type-safe ORM with PostgreSQL dialect (drizzle-orm, drizzle-kit)
- **PostgreSQL Driver**: @neondatabase/serverless for serverless PostgreSQL connections
- **Schema validation**: drizzle-zod for automatic Zod schema generation from Drizzle schemas

**Validation & Type Safety**
- **Zod**: Runtime type validation for API inputs and form data
- **TypeScript**: Static type checking across frontend and backend

**Utilities**
- **class-variance-authority**: Type-safe component variant management
- **clsx**: Conditional className composition
- **date-fns**: Date formatting and manipulation

**Development Tools**
- **Vite plugins**: Runtime error overlay, development banner (Replit-specific)
- **esbuild**: Fast bundler for server code with selective dependency bundling
- **tsx**: TypeScript execution for development server

**Form Handling**
- **react-hook-form**: Form state management and validation
- **@hookform/resolvers**: Integration between react-hook-form and Zod schemas

**Game Assets**
- Custom retro gaming hero background image stored in attached_assets directory
- Google Fonts (Press Start 2P, Inter) for typography loaded via CDN

## Recent Changes

- **Nov 30, 2025**: Initial full implementation of Simon Games application
  - Created landing page with hero section and game cards
  - Implemented fully playable Simon Says game with audio feedback
  - Added scoreboard page with real-time leaderboard
  - Set up PostgreSQL database for score persistence
  - Implemented accessibility features (high contrast, reduced motion, keyboard controls)
  - Added dark/light theme toggle
