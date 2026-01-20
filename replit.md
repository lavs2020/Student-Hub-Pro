# AcademiaAdmin - Student Management System

## Overview

AcademiaAdmin is a full-stack student records management application built with a React frontend and Express backend. The application provides CRUD operations for managing student records including personal information, enrollment details, courses, and academic performance (GPA). It features a modern, responsive dashboard interface with search functionality and real-time data updates.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state with automatic cache invalidation
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom theme configuration using CSS variables for theming
- **Form Handling**: React Hook Form with Zod validation via @hookform/resolvers
- **Build Tool**: Vite with path aliases (@/ for client/src, @shared/ for shared code)

### Backend Architecture
- **Framework**: Express 5 on Node.js with TypeScript
- **API Design**: RESTful endpoints under /api/* prefix
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Validation**: Zod schemas shared between frontend and backend via /shared directory
- **Development**: Hot module replacement via Vite middleware integration

### Shared Code Pattern
The `/shared` directory contains code used by both frontend and backend:
- `schema.ts`: Drizzle database table definitions and Zod insert schemas
- `routes.ts`: API route definitions with path patterns, input schemas, and response types

This pattern enables type-safe API contracts across the stack.

### Data Layer
- **Database**: PostgreSQL accessed via node-postgres (pg) pool
- **Schema Management**: Drizzle Kit for migrations (drizzle-kit push)
- **Storage Pattern**: Repository pattern via `DatabaseStorage` class implementing `IStorage` interface

### Build System
- **Development**: tsx running server/index.ts with Vite middleware for frontend HMR
- **Production**: Custom build script using esbuild for server bundling, Vite for client build
- Server dependencies are selectively bundled to reduce cold start times

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connection via DATABASE_URL environment variable
- **Drizzle ORM**: Database queries and schema management
- **connect-pg-simple**: Session storage (available but not currently active)

### UI Libraries
- **Radix UI**: Full suite of accessible, unstyled UI primitives (dialogs, dropdowns, forms, etc.)
- **Lucide React**: Icon library
- **Embla Carousel**: Carousel component
- **React Day Picker**: Calendar/date picker
- **Vaul**: Drawer component
- **cmdk**: Command palette component

### Development Tools
- **Replit Vite Plugins**: Runtime error overlay, cartographer, dev banner for Replit environment
- **TypeScript**: Full type checking across client, server, and shared code

### Fonts
- Google Fonts: DM Sans (body text), Outfit (display headings)