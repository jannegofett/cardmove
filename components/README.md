# Components Structure

This directory follows a feature-based architecture pattern for better maintainability and scalability.

## Directory Structure

```
components/
├── common/           # Shared components across features
│   └── loading/      # Loading states and skeletons
├── features/         # Feature-specific components
│   └── cards/        # Card-related components
├── layout/           # Layout and page structure components
└── ui/               # Third-party UI components (shadcn/ui)
```

## Organization Principles

### `/common`
- **Purpose**: Reusable components that don't belong to any specific feature
- **Examples**: Loading skeletons, modals, form inputs, buttons
- **Naming**: Generic, descriptive names

### `/features`
- **Purpose**: Feature-specific components grouped by domain
- **Structure**: Each feature has its own folder with related components
- **Examples**: `/cards`, `/auth`, `/dashboard`, `/settings`
- **Naming**: Domain-driven naming

### `/layout`
- **Purpose**: Components that define page structure and layout
- **Examples**: Headers, footers, sidebars, navigation
- **Naming**: Layout-focused names

### `/ui`
- **Purpose**: Third-party UI library components (shadcn/ui)
- **Note**: These are auto-generated and should not be modified
- **Import**: Always import from `@/components/ui/`

## Import Guidelines

```typescript
// Feature components - use relative imports within the same feature
import CardItem from "./card-item";

// Cross-feature imports - use absolute paths with default imports
import LoadingSkeleton from "@/components/common/loading/skeleton";

// UI components - always use absolute paths with named imports
import { Button } from "@/components/ui/button";
```

## Export Pattern

All components follow the same export pattern:

```typescript
const ComponentName = () => {
  // component logic
  return <div>Component content</div>;
};

export default ComponentName;
```

## Best Practices

1. **Single Responsibility**: Each component should have one clear purpose
2. **Feature Cohesion**: Keep related components together in feature folders
3. **Shared Components**: Extract reusable logic to `/common`
4. **Consistent Naming**: Use descriptive, consistent naming conventions
5. **Default Exports**: Always use default exports for components
6. **Arrow Functions**: Use arrow function syntax for consistency
