# ToolCloud.in - Online Tool Platform

## Overview

ToolCloud.in is a comprehensive web application that provides 384+ free online tools across various categories including PDF manipulation, image processing, video editing, audio tools, and more. The platform features a responsive design with user authentication, premium tool access, GDPR compliance, and integrated advertising system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with SPA architecture
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with custom design tokens and dark/light theme support
- **State Management**: React Context for authentication and theme state, TanStack Query for server state
- **Form Handling**: React Hook Form with Zod validation schemas

### Backend Architecture
- **Server**: Express.js with TypeScript in ESM module format
- **API Design**: RESTful API endpoints with JSON responses
- **Session Management**: Cookie-based sessions with secure HTTP-only cookies
- **Development**: Vite middleware integration for hot module replacement in development
- **Error Handling**: Centralized error handling with proper HTTP status codes

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Provider**: Neon Database for serverless PostgreSQL hosting
- **Schema Management**: Drizzle Kit for migrations and schema generation
- **Fallback Storage**: In-memory storage implementation for development/testing

### Authentication and Authorization
- **Dual Authentication**: 
  - Firebase Authentication for Google OAuth integration
  - Custom email/password authentication via backend
- **Session Management**: Server-side session tokens stored in HTTP-only cookies
- **User Context**: React Context provides authentication state across components
- **Premium Access**: Differentiated tool access based on authentication status

### Tool Management System
- **Dynamic Tool Loading**: Tools fetched via REST API with category and search filtering
- **Tool Categories**: 21+ categories with color-coded visual organization
- **Premium Features**: Tiered access system for advanced tool functionality
- **Tool Routing**: Individual tool pages with dynamic routing and related tool suggestions

### UI/UX Design Patterns
- **Responsive Grid**: CSS Grid with Tailwind breakpoints (2-6 columns based on screen size)
- **Component Library**: Modular shadcn/ui components with consistent theming
- **Dark/Light Theme**: CSS custom properties with system preference detection
- **Mobile-First**: Progressive enhancement from mobile to desktop layouts
- **Loading States**: Skeleton components and loading indicators for async operations

### Performance Optimizations
- **Code Splitting**: Vite-based chunking and lazy loading
- **Asset Optimization**: Font preloading and DNS prefetching
- **Caching Strategy**: TanStack Query for intelligent client-side caching
- **Bundle Analysis**: Development tools for performance monitoring

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database toolkit with schema validation

### Authentication Services
- **Firebase Authentication**: Google OAuth provider integration
- **Custom JWT**: Server-side token management for session persistence

### Development Tools
- **Vite**: Build tool with hot module replacement and development server
- **TypeScript**: Static type checking across frontend and backend
- **ESLint/Prettier**: Code quality and formatting tools

### UI/Design Dependencies
- **Radix UI**: Headless component primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Typography loading with Inter font family

### Analytics and Advertising
- **Google AdSense**: Advertising integration with responsive ad units
- **GDPR Compliance**: Cookie consent management with localStorage persistence

### Query and State Management
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Form state management with validation
- **Zod**: Runtime type validation for forms and API responses

### Build and Deployment
- **ESBuild**: Fast JavaScript bundling for production builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer
- **Node.js**: Runtime environment with ES modules support