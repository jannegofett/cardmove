# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a Next.js 15 project called "cardmove" built with:
- **Framework**: Next.js 15.4.6 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 with PostCSS
- **Fonts**: Geist Sans and Geist Mono via next/font/google
- **Build Tool**: Next.js with Turbopack for development

## Development Commands

```bash
# Start development server (uses Turbopack for faster builds)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting (ESLint with Next.js config)
npm run lint
```

## Project Structure & Architecture

### App Router Structure
- **app/layout.tsx**: Root layout with Geist fonts configuration and global styles
- **app/page.tsx**: Homepage component with Next.js starter template
- **app/globals.css**: Global styles with Tailwind imports and CSS variables for dark/light theme

### Styling System
- Uses Tailwind CSS v4 with `@tailwindcss/postcss` plugin
- CSS custom properties for theme variables (background/foreground colors)
- Built-in dark mode support via `prefers-color-scheme`
- Geist font family integration with CSS variables

### TypeScript Configuration
- Target: ES2017 with modern features enabled
- Path mapping: `@/*` points to project root
- Strict mode enabled with Next.js plugin integration
- Bundler module resolution for optimal tree-shaking

### Key Technologies
- **React 19.1.0**: Latest React with concurrent features
- **Next.js 15**: App Router with server components by default
- **Turbopack**: Used in development for faster compilation
- **Tailwind CSS v4**: Latest version with inline theme configuration

## Development Workflow

### File Organization
- Components should be placed in `app/` directory following App Router conventions
- Use Server Components by default, add `'use client'` only when necessary
- Static assets go in `public/` directory

### Styling Patterns
- Tailwind classes are preferred over custom CSS
- Use CSS custom properties in `globals.css` for theme values
- Font variables are available as `--font-geist-sans` and `--font-geist-mono`

### TypeScript Usage
- All components are TypeScript (.tsx)
- Type imports use `import type` syntax
- React component props should use `Readonly<>` wrapper for immutability
