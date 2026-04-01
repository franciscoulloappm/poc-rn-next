# POC — Module Federation: React SPA + React Native

## Objetivo

Demostrar el uso de **Module Federation** para compartir componentes entre una aplicación web (React SPA) y una aplicación móvil (React Native), usando un monorepo Nx.

---

## Stack

| Parte | Tecnología |
|---|---|
| Monorepo | Nx |
| Remote (web) | React SPA + Rspack + `@module-federation/enhanced` |
| Host (mobile) | React Native Bare + `@callstack/repack` v5 |
| Estilos web | TailwindCSS |
| Estilos mobile | NativeWind + StyleSheet |

---

## Arquitectura

```
┌──────────────────────────────────┐
│   React Native (Host)            │
│   @callstack/repack v5           │
│   Puerto: 8081                   │
│                                  │
│   - React.lazy() + Suspense      │
│   - Repack.plugins.MFPlugin      │
│   - ScriptManager (runtime)      │
└───────────────┬──────────────────┘
                │
                │  GET /remoteEntry.js
                ▼
┌──────────────────────────────────┐
│   React SPA (Remote)             │
│   Rspack + @module-federation    │
│   Puerto: 3000                   │
│                                  │
│   Expone: ./Calculator           │
│   Archivo: remoteEntry.js        │
└──────────────────────────────────┘
```

---

## Estructura del proyecto

```
poc/
├── apps/
│   ├── points-calculator/          # React SPA — Remote MF
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── Calculator.tsx        # Componente web (expuesto via MF)
│   │   │   │   └── Calculator.simple.tsx # Componente web sin Tailwind
│   │   │   ├── lib/
│   │   │   │   └── calculator.ts         # Lógica de negocio compartida
│   │   │   ├── bootstrap.tsx             # Entry asíncrono (requerido por MF)
│   │   │   ├── main.simple.tsx           # Entry principal → import('./bootstrap')
│   │   │   └── main.tsx
│   │   ├── rspack.simple.config.js       # Config activa con MF (usa builtin:swc-loader)
│   │   ├── rspack.config.ts              # Config Nx (requiere contexto Nx para ejecutarse)
│   │   └── index.html
│   │
│   └── mobile/                     # React Native Bare — Host MF
│       ├── src/
│       │   ├── App.tsx                   # Carga RemoteCalculator via React.lazy
│       │   ├── components/
│       │   │   └── Calculator.tsx        # Componente nativo fallback (StyleSheet)
│       │   └── types/
│       │       └── remote.d.ts           # Tipos para módulos remotos
│       ├── index.js
│       ├── rspack.config.mjs             # Config Re.Pack v5 con MF
│       └── react-native.config.js        # Registra comandos rspack de Re.Pack
```

---

## Instalación

```bash
# Desde la raíz del monorepo
npm install

# Dependencias de la app móvil
cd apps/mobile && npm install

# iOS (requiere Xcode)
cd apps/mobile && npx pod-install
```

---

## Ejecución

### 1. Servidor web — points-calculator (Remote)

```bash
# Desde la raíz del monorepo
npx rspack serve --config apps/points-calculator/rspack.simple.config.js

# Disponible en http://localhost:3000
# remoteEntry.js disponible en http://localhost:3000/remoteEntry.js
```

### 2. Dev server móvil — Re.Pack (Host)

```bash
cd apps/mobile
npx react-native start --config rspack.config.mjs

# Dev server en http://localhost:8081
```

### 3. Correr en dispositivo/simulador

```bash
cd apps/mobile

# iOS (requiere Xcode y simulador)
npx react-native run-ios

# Android (requiere Android Studio y emulador)
npx react-native run-android
```

---

## Hallazgos del POC

### ✅ Lo que funciona

1. **React SPA con Module Federation**
   - Rspack + `@module-federation/enhanced` expone `Calculator.tsx` en `remoteEntry.js`
   - El entry point debe ser **asíncrono** (`main.tsx` → `import('./bootstrap')`) para que MF inicialice correctamente los shared modules antes del render
   - Sin bootstrap asíncrono, React se carga antes de que MF resuelva las dependencias compartidas y la pantalla queda en blanco

2. **Re.Pack v5 con Module Federation**
   - `@callstack/repack` v5 usa `Repack.plugins.ModuleFederationPlugin` (no el de `@module-federation/enhanced`)
   - Requiere plugins adicionales para Expo, NativeWind y Reanimated:
     - `@callstack/repack-plugin-expo-modules`
     - `@callstack/repack-plugin-nativewind`
     - `@callstack/repack-plugin-reanimated`
   - El `react-native.config.js` debe registrar `commands/rspack` (no `commands/webpack`)
   - `Repack.Federated.SHARED_REACT` y `SHARED_REACT_NATIVE` son los valores correctos para `shared`

3. **Monorepo Nx**
   - La configuración `rspack.config.ts` del proyecto Nx requiere el contexto de Nx (`nx run`) para funcionar; no puede ejecutarse con `npx rspack serve` directamente
   - La solución fue crear `rspack.simple.config.js` independiente de Nx

### ❌ Limitaciones encontradas

1. **Expo Go NO es compatible con Re.Pack**
   - Expo Go usa Metro bundler internamente
   - Re.Pack reemplaza Metro con Rspack/webpack como bundler
   - Para usar Re.Pack en dispositivo se necesita un **development build nativo** compilado con Xcode o Android Studio
   - Referencia: [super-app-showcase](https://github.com/callstack/super-app-showcase) de Callstack usa exactamente este patrón

2. **Componentes web ≠ componentes React Native**
   - Un componente React web (`div`, `input`, `button`) **no puede cargarse en React Native** — son plataformas distintas
   - Module Federation en React Native comparte componentes que usan primitivos de React Native (`View`, `Text`, `TextInput`, `TouchableOpacity`)
   - El patrón correcto para cross-platform es compartir la **lógica de negocio** (ej: `calculator.ts`) y tener implementaciones de UI separadas por plataforma

3. **`ts-loader` no funciona en Rspack**
   - Rspack tiene su propio loader integrado: `builtin:swc-loader`
   - Configuración correcta:
     ```js
     {
       test: /\.tsx?$/,
       use: {
         loader: 'builtin:swc-loader',
         options: {
           jsc: {
             parser: { syntax: 'typescript', tsx: true },
             transform: { react: { runtime: 'automatic' } },
           },
         },
       },
     }
     ```

4. **`@callstack/repack/babel-plugin` no existe en Re.Pack v5**
   - Fue eliminado; debe removerse del `babel.config.js`

5. **`nativewind/babel` causa error en Metro**
   - En el `babel.config.js` con `babel-preset-expo` + `jsxImportSource: 'nativewind'`, no debe incluirse `nativewind/babel` como plugin adicional — ya está integrado en el preset

6. **Rutas en `exposes` de MF son relativas al CWD**
   - Cuando se ejecuta `rspack serve` desde la raíz del monorepo, las rutas relativas en `exposes` se resuelven desde la raíz, no desde el directorio del proyecto
   - Solución: usar `path.resolve(__dirname, 'src/components/Calculator.tsx')`

### 🔍 Referencia recomendada

El repositorio [callstack/super-app-showcase](https://github.com/callstack/super-app-showcase) es la referencia oficial para implementar Module Federation en React Native con Re.Pack. Características clave:
- Usa `pnpm` como package manager
- Requiere Node.js 22+
- Cada mini-app se compila como development build nativo independiente
- El host carga los remotes en runtime via `ScriptManager`

---

## Versiones clave

| Paquete | Versión |
|---|---|
| `@callstack/repack` | `5.2.5` |
| `@module-federation/enhanced` | `^0.6.0` |
| `react-native` | `0.76.9` |
| `expo` | `^54.0.0` |
| `@rspack/core` | `^1.0.0` |