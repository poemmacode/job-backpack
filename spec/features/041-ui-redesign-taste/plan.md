# Plan — Feature 041: UI Redesign (taste-skill)

## Enfoque

La skill está pensada para sitios de empresa (landing). Se aplica completa a `/` y como **capa de
sistema** (tokens, botones, tarjetas, foco, movimiento) a auth y dashboard. Todo se construye en el
stack actual (Next.js App Router + React + TypeScript + Tailwind v4), sin dependencias npm nuevas.

```
Skill (fuera del repo)                     Proyecto
~/.claude/skills/design-taste-frontend
  scripts/start.mjs deal  ──paleta/par──▶  src/app/globals.css  (@theme tokens)
  assets/layout/deal.mjs  ──hero──────▶  src/features/landing/components/*.tsx
  scripts/moments.mjs     ──momentos──▶  src/features/landing/components/*.tsx
  assets/motion           ──hover/enter─▶  (ver Decisión 2)
  scripts/gate.mjs, copy-lint, check  ◀── http://localhost:3000/  (npm run dev)
```

## Decisiones que requieren aprobación

### Decisión 1 — Alcance

- **Recomendado:** landing completa + auth y dashboard solo con la capa de sistema (como dice
  `spec.md`).
- Alternativa: solo la landing. Es más rápido, pero el dashboard queda con otro estilo y con los
  emojis en el sidebar.

### Decisión 2 — Cómo entra el kit de la skill (arquitectura)

La skill, en un proyecto existente, propone copiar su kit a `public/assets/` y cargarlo como
archivos planos (`system.css` 104 KB, `system.js` 36 KB, `motion/` 96 KB). Eso mete una segunda
capa de CSS al lado de Tailwind, lo que es un cambio de arquitectura según `tech-stack.md`.

- **Recomendado: portar.** Pasar los tokens y las reglas de la skill a `@theme` de Tailwind v4 y a
  componentes React. Del kit solo se copia `motion.css` + `motion.js` a `public/assets/motion/`
  (la skill prohíbe reimplementar la capa de movimiento) y se carga con `next/script` solo en la
  landing. El dashboard usa transiciones de Tailwind equivalentes (hover 2px, presión, foco).
  - Pro: respeta `tech-stack.md`, un solo sistema de estilos, sin CSS sin usar.
  - Contra: el gate puede marcar diferencias menores frente al kit original; se resuelven en
    las rondas de corrección o con waivers justificados.
- Alternativa: copiar el kit completo a `public/assets/` y cargarlo en la landing.
  - Pro: fidelidad exacta a la skill, menos trabajo en la landing.
  - Contra: dos sistemas de estilo (kit + Tailwind), ~240 KB extra en `/`, y el dashboard igual
    tendría que portarse a Tailwind.

### Decisión 3 — Fotografías

La skill pide fotos reales de personas usando el producto en páginas de software. No hay fotos
propias.

- **Recomendado:** sin fotografías en esta feature; la landing se apoya en la UI real
  (`app-frame`), diagramas y tipografía. Se deja como idea en el roadmap.
- Alternativa: fotos de stock con licencia libre (`photos.mjs search`), listadas como stand-ins y
  con el crédito en una línea del footer.

## Archivos afectados

| Archivo / carpeta | Acción |
|---|---|
| `src/app/globals.css` | Tokens `@theme`, quitar Arial y `!important` de inputs, `prefers-reduced-motion` |
| `src/app/layout.tsx` | Fuentes repartidas (vía `next/font`, ya incluido en Next), `theme-color`, metas de la skill |
| `src/app/page.tsx` | Nueva composición de secciones de la landing |
| `src/features/landing/components/*` | Reescritura: Hero, secciones, cierre, footer; nuevo `AppFrame` con UI de ejemplo |
| `src/components/Navbar.tsx` | Nav repartida, skip link, botón de menú con estado |
| `src/components/Button.tsx` | Un par de estilos con tokens, hover/presión/foco. Misma API (`variant`, `size`) |
| `src/components/Sidebar.tsx` | Íconos SVG en lugar de emojis, estado activo con acento |
| `src/components/icons/` | Nuevo: set de íconos SVG del sidebar (sin dependencia) |
| `src/features/auth/components/*` | Tokens en campos, botones y foco |
| `src/features/*/components/*` (dashboard) | Reemplazar clases de color sueltas por tokens; familia única de tarjeta/badge |
| `public/assets/motion/` | Solo con Decisión 2 recomendada: `motion.css`, `motion.js` del kit |
| `.gitignore` | Agregar `.taste-skill/chrome-*` y `shots/` (perfiles de Chrome y capturas del gate) |
| `spec/constitution/roadmap.md` | Agregar 041 e ideas futuras |
| `README.md` | Documentar cómo correr el gate de la skill |

`.taste-skill/history.json`, `layout-history.json` y `waivers.json` sí se commitean (historial del
reparto y waivers justificados).

## Flujo de la skill aplicado

1. Armar el gate contra el dev server:
   `node <skill>/scripts/gate.mjs --start http://localhost:3000/ --kind software --category "job application tracker" --primary "Create your free account"`
2. Escribir todo el copy primero (fact sheet + voice card en este plan) y pasarlo por
   `copy-lint.mjs --kind software`.
3. Repartir: hero (`deal.mjs --type software --has ui`), paleta y par tipográfico
   (`start.mjs deal --page software --trade "job search tools"`), momentos
   (`moments.mjs pick --page software --count 1`), nav/footer/cierre/ritmo/botones/marca.
   Se toma el primer resultado. Si la paleta choca con el ícono actual (gradiente azul-verde de
   `BackpackIcon`), se toma la siguiente y se anota aquí. Nunca violeta.
4. Registrar el reparto en este plan (sección "Reparto", se llena en la tarea 2).
5. Construir la landing en TSX con los tokens; luego auth y dashboard.
6. Revisar con `copy-lint`, `consistency.mjs`, `check.mjs`, `shoot.mjs`, `perf.mjs` y por último
   `gate.mjs` (hasta 3 rondas de corrección).
7. Lint, tests, build.

Las herramientas de la skill corren con Node 22+ y Chrome desde la carpeta de la skill; no se
agregan a `package.json`.

## Reparto

Línea 1: **software** (`data-type="software"`, `site-kind` software).

Línea 2 (salida de los dealers, `.taste-skill/*history.json`):

| Pieza | Resultado | Nota |
|---|---|---|
| Hero | `triptych` | titular a la izquierda, collage de piezas de UI que cambia cada 2.8 s, botón grande a la derecha |
| Paleta | `teal-on-paper` | fondo casi blanco y verde azulado: una herramienta de trabajo sobria para papeleo de búsqueda de empleo; no choca con el gradiente azul-verde del `BackpackIcon` |
| Tipografía | `instrument` (Instrument Sans + DM Mono) | cargada con `next/font/google` |
| Radio | `soft` (8/12/20) | |
| Nav | `nav-centre` | |
| Footer | `footer-dark` | |
| Cierre | `close-type` | |
| Ritmo | `surface-pairs` | repartido de nuevo: salió `space` (un solo fondo), pero el momento necesita una sección sobre otro fondo |
| Botones | `arrow` | |
| Marca | logo propio (`BackpackIcon`) | el logo del cliente reemplaza la marca repartida |
| Momento | `line-carries-colour` | en la sección de analytics, sobre el fondo `surface` |
| Efecto shader | ninguno | Decisión 2: no se copia el kit de efectos WebGL; se reporta como desviación |

Carga del kit (ajuste a la Decisión 2): `motion.css`/`motion.js` y el momento
(`moments.js`, `lib.js`, `line-carries-colour/`) se copian tal cual a `public/assets/` y se cargan
en el layout raíz, para que la capa de hover/press sea la misma en landing, auth y dashboard. No se
reimplementan.

### Fact sheet

| Campo | Contenido (fuente) |
|---|---|
| Qué es | Un tracker de postulaciones de empleo (mission.md) |
| Para quién | Profesionales de tecnología: engineers, data, DevOps, QA, PM, diseño (mission.md) |
| Qué usan hoy | Hojas de cálculo, correos, LinkedIn, Notion y notas sueltas (mission.md) |
| Dolor | No recordar qué CV se mandó a qué empresa (mission.md) |
| Números | 5 estados (Interested, Applied, Interview, Offer, Rejected); aviso a los 14 días sin avance; CV en PDF/DOC/DOCX hasta 10 MB (código) |
| Detalle raro y cierto | Cada vacante guarda si pide inglés y qué nivel (schema `Job.englishLevel`) |
| Límite | La extensión es solo para Chrome |
| Enemigo | La hoja de cálculo de postulaciones |
| Oferta | Crear una cuenta (`/signup`); sin precio en ningún documento, así que no se menciona precio |

### Voice card

```
Voice: the product as the hero (copy-registers.md 11)
Pairs: exact, not cold; sure, not loud
Person: Job Backpack is the subject of feature lines; "you" for what the reader gets
Sentences: 8 to 16 words; one longer one where it explains
Humour: none
House words: application, role, resume version, stage, recruiter (the same word every time)
Never: virtue words, invented customers or numbers, AI claims (035-039 are pending)
```

### Pantallas

| # | id | idea | imagen (tipo) | pantallas |
|---|---|---|---|---|
| 1 | hero | Tracker de postulaciones para tech, 5 estados | collage de piezas de UI (object) | 1 |
| 2 | `tracker` | La lista y la postulación abierta | `app-frame` (object) | 1 |
| 3 | `resumes` | Qué CV fue a qué empresa | split-text-left, lista de versiones (UI fragment) | 1 |
| 4 | `follow-up` | Avisos, reclutadores, notas | tres tarjetas con fragmento (UI fragments) | 1 (2 en tablet y teléfono) |
| 5 | `analytics` | Dónde se frenan las postulaciones; momento `line-carries-colour` | marco ancho con embudo (UI fragment) | 1 |
| 6 | `extension` | Guardar una vacante desde Chrome | split-text-left, página de empleo con el popup de la extensión encima (icon, UI) | 1 |
| 7 | `questions` | Preguntas | FAQ con panel de estados, archivos y Chrome (UI fragment) | 1 (2 en teléfono) |
| 8 | `contact` | Cierre + footer | close-type + footer-dark | 1 |

Movimiento: entrada del hero (el nombre llega primero, luego la acción); collage del hero (muestra
tres partes del producto en el espacio de una); `line-carries-colour` en analytics (marca el paso al
fondo `surface`); hover/press en todo enlace, botón y tarjeta enlazada.

## Riesgos

- **Tests de snapshot/texto:** cambiar copy y clases puede romper tests de componentes de landing
  y sidebar. Se actualizan los tests afectados sin cambiar lo que verifican de comportamiento.
- **El gate necesita el dev server** con `.env.local` válido (ya existe). La landing es pública,
  así que no requiere login.
- **Dashboard extenso** (~80 componentes): el cambio de tokens se hace por feature para mantener
  diffs revisables.

## Verificación

- Gate de la skill sobre `/` (criterio 4) y capturas a 1440, 1024, 820, 768, 390.
- Revisión manual de `/login`, `/signup`, `/dashboard`, `/dashboard/kanban`, `/dashboard/jobs` en
  el navegador.
- `npm run lint`, `npm run test:run`, `npm run build`.

## Ajustes durante la implementación

Cambios que el checker de la skill o la revisión obligaron a hacer, sin salir del alcance aprobado:

- **Middleware.** El `matcher` de `src/middleware.ts` excluye `assets/`: sin eso, `/assets/moments/*.js` y
  `/assets/motion/*` redirigían a `/login` y ni el momento ni la capa de movimiento corrían.
- **`motion.css`** se enlaza como archivo (`<link>` en `layout.tsx`) en vez de importarse, para que la
  capa se pueda detectar; ESLint ignora `public/assets/**` (código del kit, sin cambios).
- **Radios.** `@theme` mapea la escala suave a los nombres de Tailwind: `rounded-lg` 8px (controles),
  `rounded-xl` 12px (tarjetas), `rounded-2xl` 20px (marcos). Mapear `--radius-lg` a 20px redondeaba todos los
  inputs del dashboard.
- **Foco.** Se quitaron `focus:outline-none`, `outline-none` y los `focus:ring-*` del dashboard: el anillo
  único es el `:focus-visible` de `globals.css`.
- **Encabezados.** Cada h2/h3 nombra una parte del producto (copy-headings): "Resume versions linked to each
  application", "Follow-ups on every application", "Recruiters linked to each application", etc.
- **Contraste.** Los párrafos van en `ink`; `muted` (5.1:1) queda para etiquetas y la mitad gris del h2.
- **Maquetas.** Las ventanas dibujadas llevan `data-ui` / `.ui` como en el kit; los paneles del app-frame
  se separan por el gutter y la columna derecha cae en la línea 7 de la grilla.
- **Extensión.** El popup se dibuja sobre una página de empleo, con título, descripción y "Save job" como en
  `extension/popup`.
- **`metadataBase`** sale de `NEXT_PUBLIC_SITE_URL` (ya usada por auth); se documentó en `.env.example`.
