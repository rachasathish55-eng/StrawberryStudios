# Strawberry Studios Website

## Overview

This is a modern, responsive marketing website for Strawberry Studios, an AI education technology company. The site showcases their flagship product CocoMam.app, a 24/7 Interactive 2D AI Teacher platform. Built as a full-stack web application with a React frontend and Express.js backend, the site features smooth animations, contact form functionality, and a professional design system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible UI components
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema**: Shared TypeScript schemas between frontend and backend using Zod
- **Storage**: Dual storage implementation - in-memory for development and PostgreSQL for production
- **Session Management**: Built-in session handling with PostgreSQL session store

### Database Design
- **Users Table**: Basic user authentication schema with username/password
- **Contact Messages Table**: Stores contact form submissions with name, email, subject, message, and timestamp
- **Database Provider**: Neon Database (PostgreSQL-compatible serverless database)

### Component Architecture
- **Design System**: shadcn/ui components with Radix UI primitives for accessibility
- **Layout**: Responsive design with mobile-first approach
- **Animations**: CSS-based animations with intersection observer for scroll-triggered effects
- **Section-based Structure**: Modular page sections (Hero, About, CocoMam, Technology, Team, Partners, Contact, Footer)

### API Design
- **Contact Endpoint**: POST `/api/contact` for form submissions with validation
- **Admin Endpoint**: GET `/api/contact-messages` for retrieving all contact messages
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Validation**: Zod schema validation on both client and server sides

### Development Workflow
- **Environment**: Development server with hot reload via Vite
- **Database Migrations**: Drizzle Kit for database schema management
- **Type Safety**: End-to-end TypeScript with shared schemas
- **Build Process**: Separate client and server builds with ESBuild for server bundling

## External Dependencies

### Core Dependencies
- **React Ecosystem**: React, React DOM, React Hook Form, TanStack Query
- **UI Framework**: Radix UI primitives, shadcn/ui components, Tailwind CSS
- **Backend**: Express.js, Drizzle ORM, Zod validation
- **Database**: Neon Database (@neondatabase/serverless), PostgreSQL session store
- **Icons**: Lucide React icons, React Icons for brand logos
- **Typography**: Inter font family from Google Fonts

### Development Tools
- **Build Tools**: Vite, ESBuild, TypeScript
- **Database Tools**: Drizzle Kit for migrations
- **Styling**: PostCSS, Autoprefixer, Tailwind CSS
- **Development**: tsx for TypeScript execution, Replit-specific plugins

### Third-party Integrations
- **Font Provider**: Google Fonts (Inter font family)
- **Icon Libraries**: Lucide React for interface icons, React Icons for brand/social icons
- **Animation**: CSS-based animations with Intersection Observer API
- **Form Handling**: Built-in browser validation enhanced with Zod schemas