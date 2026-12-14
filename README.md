
# QueuePass Frontend

Next.js (App Router) + TypeScript frontend for QueuePass Event Ticketing & Auto-Waitlist.


## Architecture

```text
src/
├── app/
│   ├── (routes)/   # App Router pages & layouts (Server Components by default)
│   └── api/        # Next.js Route Handlers
├── components/     # Pure presentational & layout UI components
├── hooks/          # Custom React hooks bridging UI, state, and services
├── store/          # Shared atomic client state
├── services/       # API clients, fetch wrappers, and DTO mappers
└── types/          # Shared TypeScript interfaces, types, and schemas
````

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
