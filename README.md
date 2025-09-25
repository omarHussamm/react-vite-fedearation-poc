# Vite Federation Demo

Micro-frontend architecture with 4 React applications featuring routing, shared layout, and auth state:

- **Host** - Main shell app with routing and shared AuthContext
- **Remote** - Exposes shared Button component and pages
- **Remote2** - Provides federated App components  
- **Remote3** - Task management components (AddTask, TaskList, etc.)

**Implementation:**
- React Router handles navigation between federated apps
- AuthContext provider wraps the entire app, sharing user state across remotes
- Host provides consistent header/navigation layout for all federated components
- Remote apps access shared auth state via useAuth hook

## Quick Start

```bash
pnpm install
pnpm run build  
pnpm run serve
```

- HOST: http://localhost:5000
- REMOTE: http://localhost:5001

Use `pnpm stop` to stop all services.
