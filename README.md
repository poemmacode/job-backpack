# Job Backpack

App web para ayudar a profesionales de tecnología a organizar y dar seguimiento a sus postulaciones de empleo.

## Stack

- **Frontend**: Next.js (App Router), React, TypeScript, TailwindCSS
- **Backend**: Node.js, Next.js Route Handlers, TypeScript
- **Database**: Supabase PostgreSQL
- **ORM**: Prisma
- **Auth**: Supabase Auth
- **Storage**: Supabase Storage
- **Testing**: Vitest, React Testing Library
- **Linting**: ESLint, Prettier
- **Deployment**: Vercel

## Setup

### 1. Instalar dependencias

```bash
npm install
```

### 2. Variables de entorno

Copia `.env.example` a `.env` y configura las variables (`NEXT_PUBLIC_SITE_URL` es la dirección
pública del sitio: redirecciones de auth e imágenes para compartir):

```bash
cp .env.example .env
```

### 3. Base de datos

```bash
npx prisma migrate dev
npx prisma generate
```

### 4. Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## Comandos

| Comando          | Descripción            |
| ---------------- | ---------------------- |
| `npm run dev`    | Desarrollo local       |
| `npm run build`  | Build de producción    |
| `npm run start`  | Iniciar en producción  |
| `npm run test`   | Ejecutar tests         |
| `npm run lint`   | Ejecutar ESLint        |
| `npm run format` | Formatear con Prettier |

## Estructura

```
src/
├── app/            # App Router pages y layouts
├── features/       # Feature-based modules
├── components/     # Componentes compartidos
├── hooks/          # Custom hooks
├── lib/            # Utilidades y clientes (Supabase, Prisma)
├── server/         # Server-side logic
├── prisma/         # Schema de Prisma
├── types/          # TypeScript types
└── utils/          # Utility functions
```

## Diseño (Feature 041)

La interfaz sigue la skill `design-taste-frontend` (tasteskill 2.5). Lo que hay que saber para mantenerla:

- **Tokens.** Paleta `teal-on-paper`, tipografía Instrument Sans + DM Mono y radios suaves (8/12/20) viven en
  `src/app/globals.css` (`:root` y `@theme inline`). Usa las clases de token (`bg-ground`, `bg-surface`,
  `bg-card`, `text-ink`, `text-muted`, `bg-action`, `border-line`…) en lugar de colores de Tailwind; no uses violeta.
  `rounded-lg` son controles (8px), `rounded-xl` tarjetas (12px), `rounded-2xl` marcos (20px).
- **Botones.** Todos salen de `src/components/Button.tsx`: `<Button>` o, para un enlace con aspecto de botón,
  `className={buttonClassName({ variant, size })}`. Un solo par (primario y secundario) más `danger`.
- **Íconos.** `src/components/icons/` (glifos de Lucide, ISC). Nada de emojis en la navegación.
- **Kit de la skill.** `public/assets/` (`motion/`, `moments/`, `icons/`) se copia sin cambios; ESLint lo ignora
  y el middleware de auth no lo intercepta. La landing está en `src/features/landing/` con su CSS en `landing.css`.
- **Scroll de la landing (Feature 042).** Los enlaces `#id` hacen scroll suave y dejan la sección debajo del nav
  gracias a `html:has(.lp-nav)` en `landing.css` (`scroll-behavior: smooth` + `scroll-padding-top: var(--nav)`),
  así que el resto de rutas no se anima; `data-scroll-behavior="smooth"` en `<html>` hace que Next fuerce el salto
  instantáneo en los cambios de ruta. Los enlaces del panel móvil usan `scrollToSection()` (`scroll.ts`) porque el
  panel se desmonta en el mismo click. `useActiveSection()` marca con `aria-current="location"` el enlace de la
  sección visible. Con `prefers-reduced-motion` el salto es inmediato.
- **Entrada de las secciones (Feature 043).** En la landing, cada elemento con `data-reveal` sube 16px y aparece
  una sola vez al entrar en pantalla (`reveal.ts`, montado por `<SectionReveal />`; estados en `landing.css`), con
  80ms entre los que entran juntos. Es una excepción, solo en la landing, a la regla de 041 "nothing moves because
  the page scrolled" (el kit de `public/assets/motion/` no cambia). Hero y Analytics no llevan `data-reveal` porque
  ya tienen su propia animación. Con reduced motion, `data-motion="off"`, sin JS o en una captura HeadlessChrome
  (salvo `data-motion="live"`) no se oculta nada.
- **Foco.** `globals.css` dibuja el anillo de foco (`:focus-visible`); no agregues `outline-none` ni
  `focus:outline-none`.

### Revisar la landing con la skill

Con `npm run dev` corriendo (la skill está en `~/.claude/skills/design-taste-frontend`):

```bash
S=~/.claude/skills/design-taste-frontend
node $S/scripts/copy-lint.mjs http://localhost:3000/ --kind software
node $S/scripts/consistency.mjs http://localhost:3000/ --widths 1440,1024,820,768,390 --rhythm-widths 1440,820,768,390 --profile .taste-skill/chrome-check --page software --category "job application tracker" --primary "Create your account"
node $S/assets/layout/check.mjs --url http://localhost:3000/ --profile .taste-skill/chrome-check --sizes 1440x900,1024x768,820x1180,768x1024,390x844 --shots shots/layout
node $S/scripts/gate.mjs http://localhost:3000/
```

`perf.mjs` se corre contra el build de producción (`npm run build && npm run start`), no contra `dev`.
Los perfiles de Chrome (`.taste-skill/chrome-*`) y las capturas (`shots/`) están en `.gitignore`.

## Arquitectura

Sigue la arquitectura feature-based modular descrita en `spec/constitution/architecture.md`.

**Request Flow:**

```
UI → Server Action / API Route → Service → Repository → Prisma → Supabase PostgreSQL
```
