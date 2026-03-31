# POC - Module Federation: React SPA → Expo Bare

## Stack

| Part | Technology |
|---|---|
| Monorepo | Nx |
| Remote (web) | React SPA + Rspack + `@module-federation/enhanced` |
| Host (mobile) | Expo Bare + `@callstack/repack` |
| Styles web | TailwindCSS |
| Styles mobile | NativeWind |

## Architecture

```
┌─────────────────────────────┐
│   Expo Bare (Host)          │
│   @callstack/repack         │
│                             │
│   - React.lazy()            │
│   - ScriptManager           │
│   - Hermes active           │
└──────────────┬──────────────┘
               │
               │ remoteEntry.js
               ▼
┌─────────────────────────────┐
│   React SPA (Remote)        │
│   Rspack + MF Enhanced      │
│   localhost:3000            │
│                             │
│   Exposes: Calculator.tsx    │
└─────────────────────────────┘
```

## Structure

```
poc/
├── apps/
│   ├── points-calculator/         # React SPA Remote
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   └── Calculator.tsx
│   │   │   ├── lib/
│   │   │   │   └── calculator.ts
│   │   │   └── main.tsx
│   │   └── rspack.config.ts
│   │
│   └── mobile/                    # Expo Bare Host
│       ├── src/
│       │   ├── App.tsx
│       │   └── types/
│       │       └── remote.d.ts
│       ├── index.js
│       └── rspack.config.mjs
```

## Installation

```bash
npm install
cd apps/points-calculator && npm install
cd ../mobile && npm install && npx pod-install
```

## Development

### React SPA
```bash
npm run dev:web
# http://localhost:3000
```

### Mobile
```bash
# iOS
npm run mobile:ios

# Android
npm run mobile:android
```