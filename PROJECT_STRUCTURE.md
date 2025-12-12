# Project Structure

This document outlines the professional folder structure of the SmartHire platform.

```
smarthire-platform/
├── .next/                    # Next.js build output (gitignored)
├── node_modules/             # Dependencies (gitignored)
├── public/                   # Static assets
│   └── (favicon, images, etc.)
├── src/                      # Source code
│   ├── app/                  # Next.js App Router
│   │   ├── layout.tsx        # Root layout
│   │   ├── page.tsx          # Home page
│   │   ├── globals.css       # Global styles
│   │   └── (auth)/          # Auth routes (future)
│   │   └── (recruiter)/     # Recruiter routes (future)
│   │   └── (candidate)/     # Candidate routes (future)
│   ├── components/           # React components
│   │   ├── ui/               # Reusable UI components
│   │   │   ├── button.tsx
│   │   │   └── card.tsx
│   │   └── layout/           # Layout components
│   │       ├── Header.tsx
│   │       └── Footer.tsx
│   ├── lib/                  # Utility functions
│   │   ├── utils.ts          # Helper functions
│   │   └── constants.ts     # Legacy constants (deprecated)
│   ├── hooks/                # Custom React hooks
│   │   └── index.ts
│   ├── types/                # TypeScript type definitions
│   │   └── index.ts
│   └── constants/            # Application constants
│       └── index.ts
├── .env.example              # Environment variables template
├── .gitignore                # Git ignore rules
├── .prettierrc               # Prettier configuration
├── .prettierignore           # Prettier ignore rules
├── CONTRIBUTING.md           # Contribution guidelines
├── eslint.config.mjs         # ESLint configuration
├── LICENSE                   # MIT License
├── next.config.ts            # Next.js configuration
├── next-env.d.ts             # Next.js TypeScript declarations
├── package.json              # Project dependencies and scripts
├── package-lock.json         # Dependency lock file
├── postcss.config.mjs        # PostCSS configuration
├── README.md                 # Project documentation
├── tailwind.config.ts        # Tailwind CSS configuration
└── tsconfig.json             # TypeScript configuration
```

## Directory Descriptions

### `/src/app`
Next.js App Router directory. Contains pages and layouts using the file-based routing system.

### `/src/components`
React components organized by purpose:
- `ui/` - Reusable UI components (Button, Card, Input, etc.)
- `layout/` - Layout components (Header, Footer, Sidebar, etc.)

### `/src/lib`
Utility functions and helpers used across the application.

### `/src/hooks`
Custom React hooks for reusable logic.

### `/src/types`
Centralized TypeScript type definitions for better type safety.

### `/src/constants`
Application-wide constants (routes, configuration values, etc.).

### `/public`
Static assets served directly by Next.js (images, fonts, etc.).

## Naming Conventions

- **Files**: Use `kebab-case` for files (e.g., `user-profile.tsx`)
- **Components**: Use `PascalCase` for component names (e.g., `UserProfile`)
- **Functions**: Use `camelCase` for functions (e.g., `formatCurrency`)
- **Constants**: Use `UPPER_SNAKE_CASE` for constants (e.g., `API_BASE_URL`)
- **Types/Interfaces**: Use `PascalCase` for types (e.g., `UserProfile`)

## Best Practices

1. **Component Organization**: Keep components small and focused on a single responsibility
2. **Type Safety**: Use TypeScript types for all props and function parameters
3. **Code Reusability**: Extract common logic into hooks or utility functions
4. **File Structure**: Follow the established folder structure
5. **Documentation**: Add JSDoc comments for complex functions
6. **Testing**: Write tests for critical business logic (when implemented)

