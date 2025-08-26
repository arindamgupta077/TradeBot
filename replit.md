# AI Trading Assistant

## Overview

This project is a full-stack AI-powered trading assistant specialized in Indian Stock Market analysis. The application combines a React frontend with an Express.js backend, utilizing Google's Gemini AI to provide trading insights and market analysis. The system features a chat interface where users can interact with an AI assistant that focuses exclusively on trading, finance, and stock market topics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, built using Vite for fast development and optimized builds
- **UI Library**: Shadcn/ui components built on Radix UI primitives for accessible, modern interface components
- **Styling**: Tailwind CSS with custom CSS variables for theming, including dark mode support and glass morphism effects
- **State Management**: TanStack Query (React Query) for server state management and API caching
- **Routing**: Wouter for lightweight client-side routing
- **Chat Interface**: Custom-built real-time chat interface with message bubbles, typing indicators, and session management

### Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API with dedicated chat endpoints for message handling and conversation history
- **Request Handling**: JSON and URL-encoded request parsing with comprehensive error handling middleware
- **Development Server**: Integration with Vite for hot module replacement in development mode

### Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM with migrations
- **ORM**: Drizzle with Zod schema validation for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL for cloud deployment
- **Schema**: Structured tables for users, chat messages with session tracking, and metadata storage
- **Fallback Storage**: In-memory storage implementation for development and testing scenarios

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store using connect-pg-simple
- **User Management**: Basic user creation and retrieval system with username-based identification
- **Security**: Input validation using Zod schemas for request validation and sanitization

### AI Integration
- **AI Provider**: Google Gemini AI (Generative AI) for natural language processing and trading insights
- **Specialization**: Custom system instructions focused on Indian Stock Market expertise
- **Content Filtering**: Built-in keyword detection to ensure responses remain trading and finance-focused
- **Response Handling**: Graceful error handling with fallback responses for technical difficulties

## External Dependencies

### Core Infrastructure
- **Database**: Neon Database (PostgreSQL) - Serverless PostgreSQL database hosting
- **AI Service**: Google Gemini AI - Advanced language model for trading insights and market analysis
- **Development Platform**: Replit integration with cartographer plugin for development environment

### UI and Styling
- **Component Library**: Radix UI primitives for accessible component foundations
- **Styling Framework**: Tailwind CSS with PostCSS for utility-first styling approach
- **Icons**: Font Awesome for comprehensive icon library
- **Fonts**: Google Fonts integration (Inter, DM Sans, Fira Code, Geist Mono, Architects Daughter)

### Development Tools
- **Build System**: Vite with React plugin for fast development and optimized production builds
- **Database Management**: Drizzle Kit for database migrations and schema management
- **Type Safety**: TypeScript with strict configuration across frontend and backend
- **Code Quality**: ESBuild for backend bundling and production optimization

### Runtime Dependencies
- **HTTP Client**: Fetch API for frontend-backend communication with TanStack Query caching
- **Form Handling**: React Hook Form with Hookform resolvers for form validation
- **Date Utilities**: date-fns for date manipulation and formatting
- **Utility Libraries**: clsx and class-variance-authority for conditional styling, cmdk for command palette functionality