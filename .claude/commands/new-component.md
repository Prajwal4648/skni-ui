# New Feature Component

Scaffold a new component in `src/components/`. Usage: `/new-component <ComponentName>`

Do NOT use this for shadcn primitives — those are added via `npx shadcn-ui@latest add`.

## Steps

1. Identify what props the component needs and define them in `src/types/` if they
   reference API shapes, or inline as a local interface if they are UI-only.

2. Create `src/components/<ComponentName>.tsx`:
   - Named export (no default export)
   - Props typed via a local `<ComponentName>Props` interface
   - Tailwind classes only — no inline styles
   - Import shadcn primitives from `src/components/ui/` as needed
   - No direct axios calls — accept data via props or call a hook from `src/hooks/`

## Template

```tsx
// src/components/<ComponentName>.tsx
import { cn } from '@/lib/utils';

interface <ComponentName>Props {
  className?: string;
  // add props
}

export function <ComponentName>({ className }: <ComponentName>Props) {
  return (
    <div className={cn('', className)}>
      {/* implementation */}
    </div>
  );
}
```

After creating the file, ask what data and behaviour to implement.
