# skin-frontend — Project Context

## What this is
React frontend for a skincare tracking application. Users log sessions, upload images,
view entry timelines, and receive AI-generated verdicts on their skin condition.

## Stack
- **Framework**: React 18 + TypeScript, Vite
- **UI**: shadcn/ui (auto-generated into `src/components/ui/`) + Tailwind CSS
- **Server state**: React Query (useSessions, useEntries)
- **Client state**: Zustand — auth store in `src/store/`
- **HTTP**: Axios — instance + typed functions in `src/api/`
- **Routing**: React Router v6

## Folder layout
```
src/
├── api/          axios instance + one typed function per API call
├── components/
│   ├── ui/       shadcn — never edit by hand, regenerate via CLI
│   ├── SessionList.tsx
│   ├── EntryCard.tsx
│   ├── EntryTimeline.tsx
│   ├── UploadDropzone.tsx
│   └── VerdictBadge.tsx
├── hooks/        useSessions, useEntries, useAuth
├── pages/        LoginPage, SignupPage, DashboardPage
├── store/        Zustand auth store
├── types/        API response types (no logic, types only)
└── lib/utils.ts  shadcn cn() helper — do not add unrelated utilities here
```

## Conventions
- **Components**: PascalCase filename, named export (no default exports)
- **Hooks**: `use` prefix, live in `src/hooks/`, one concern per hook
- **API functions**: typed request + response, no raw `axios` calls outside `src/api/`
- **Types**: define in `src/types/`, never inline complex types in components
- **Styling**: Tailwind utility classes only; no inline styles, no CSS modules
- **shadcn components**: add via `npx shadcn-ui@latest add <component>` — never hand-edit `src/components/ui/`
- No `any` in TypeScript

## Dev commands
```bash
npm install
npm run dev      # Vite dev server — http://localhost:5173
npm run build
npm run lint
```

## Environment
Copy `.env.example` → `.env.local`. Required variable: `VITE_API_BASE_URL`.

## Slash commands
| Command | Purpose |
|---|---|
| `/new-component` | Scaffold a feature component with types |
| `/new-endpoint` | Add a typed API function + matching hook |
| `/review` | Self-review the current diff before committing |
| `/plan` | Draft an implementation plan, no code written |

## Things to avoid
- Do not edit files under `src/components/ui/` — they are shadcn-managed
- Do not call `axios` directly outside `src/api/`
- Do not put business logic in pages — pages compose hooks and components
- Do not commit `.env.local` or any secrets
