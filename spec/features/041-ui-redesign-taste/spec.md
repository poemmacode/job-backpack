# Feature 041 — UI Redesign (taste-skill)

## Resumen

Rediseñar la UI de Job Backpack con la skill `design-taste-frontend` (tasteskill 2.5), la misma
que se aplicó a la app RESICO. El objetivo es que la landing se vea como el sitio de una empresa
de software seria (la vara de la skill: figma.com, x.ai) y que el dashboard comparta un solo
sistema visual: tokens de color, tipografía, botones, tarjetas, foco y micro-animaciones.

Para la skill, Job Backpack es de tipo **software** (`page type: software`, `site-kind: software`).

## Problema (auditoría del estado actual)

Landing (`src/app/page.tsx`, `src/features/landing/`):

- El hero es texto centrado con dos botones; no muestra el producto en ningún punto de la página.
- Las tarjetas de features usan íconos SVG genéricos dibujados a mano sobre fondo `blue-100`.
- La tarjeta "AI Insights" anuncia una función que no existe (en el roadmap, 035-039 AI siguen
  pendientes). Es copy inventado.
- Copy genérico ("Everything you need", "Get Started", "Learn More"): los botones no dicen verbo +
  objeto y los títulos no nombran cosas.
- Secciones con alturas arbitrarias (`py-20`); no hay ritmo de una sección por pantalla.

Sistema visual global:

- `globals.css` fuerza `font-family: Arial` en `body`, así que Geist (cargada en `layout.tsx`)
  nunca se aplica.
- No hay tokens de diseño: los componentes usan directamente `blue-600`, `gray-*` de Tailwind.
- `input, textarea, select { color: #171717 !important }`: un `!important` global que impide
  estilos por componente.
- `Button` solo cambia color en hover; no tiene estado de presión ni anillo de foco visible.

Dashboard (`src/components/Sidebar.tsx`, `src/features/*/components`):

- El sidebar usa emojis como íconos (📊 💼 📋 📌 …).
- Cada feature define sus propias tarjetas, badges y botones con clases sueltas; no hay una sola
  familia de tarjeta ni una sola escala de radio.

## Objetivo

1. Landing de una empresa de software: dice qué es y para quién en la primera pantalla, con un dato
   concreto, y muestra la UI real de Job Backpack en un `app-frame` (HTML vivo, no captura).
2. Un solo sistema visual (tokens) compartido por landing, auth y dashboard.
3. Sin cambiar comportamiento, rutas, datos ni lógica de negocio.

## Alcance

### Incluido

**A. Sistema de diseño (global)**

- Tokens de color, tipografía, radio y espaciado definidos en `globals.css` con `@theme` de
  Tailwind v4, a partir de la paleta y el par tipográfico que reparte la skill (`start.mjs deal`).
- Arreglar la fuente del `body` (quitar Arial) y quitar los `!important` globales de inputs.
- `Button`: una sola pareja de estilos (primario / secundario) según el estilo de botón repartido,
  con hover, presión (`:active`) y anillo de foco visible.
- Una sola familia de tarjeta (borde, radio, sombra, hover de 2px en tarjetas enlazadas).
- `prefers-reduced-motion`: todas las animaciones se detienen.

**B. Landing (`/`) — la skill completa para tipo software**

- Hero repartido por la skill (`deal.mjs --type software --has ui`), que ocupa solo la primera
  pantalla, entra una vez al cargar y lleva la acción principal: **Create your free account**
  (`/signup`).
- La UI de Job Backpack (tablero Kanban o lista de postulaciones con estados reales: Applied,
  Interview, Offer…) en un `app-frame` como HTML vivo con datos de ejemplo.
- Secciones de una o dos pantallas cada una, solo con funciones que ya existen:
  seguimiento de postulaciones y Kanban, versiones de CV vinculadas a cada postulación,
  reclutadores y notas, analytics, extensión de navegador.
- Íconos reales a color donde se nombra un producto real (p. ej. Chrome para la extensión).
- 1–2 "momentos" repartidos por la skill (`moments.mjs pick --page software`).
- Navbar, cierre y footer repartidos por la skill.
- Copy reescrito con las reglas de la skill (`copy.md`, `copy-voice.md`), en inglés (Feature 034).
- Metadatos de head: title, description, Open Graph, `theme-color`, `data-type="software"` y las
  metas `page-type` / `site-kind`.

**C. Auth (`/login`, `/signup`, `/forgot-password`)**

- Aplicar tokens, botones, campos y foco del sistema. Mismas validaciones y flujos.

**D. Dashboard (`/dashboard/*`) — solo la capa de sistema**

- Sidebar: reemplazar emojis por íconos SVG consistentes (un solo set, mismo trazo), estado activo
  con el color de acento.
- Tarjetas, badges de estado, botones, inputs y filtros pasan a usar los tokens y la familia única
  de tarjeta/botón.
- Micro-interacciones: hover en tarjetas enlazadas, foco visible, presión en botones.
- Sin cambios de layout de información, sin nuevas vistas.

### Excluido

- Cambios de funcionalidad, rutas, base de datos, API o validaciones.
- Efectos shader, WebGL o escenas grandes en el dashboard (solo podrían ir en la landing, y solo
  si la skill los reparte).
- Rediseño de la información del dashboard (qué métricas se muestran, orden de vistas).
- Modo oscuro.
- La extensión de navegador (`extension/`).
- Nuevas dependencias npm (ver plan: los scripts de la skill corren desde la carpeta de la skill y
  no se instalan en el proyecto).
- Testimonios, logos de clientes o cifras de uso: no existen datos reales, y la skill prohíbe
  inventarlos.

## Criterios de aceptación

1. La primera pantalla de `/` a 1440x900 contiene solo el hero, dice qué es Job Backpack y para
   quién, con un dato concreto, y su botón principal lleva a `/signup`.
2. La landing muestra la UI de Job Backpack en un `app-frame` en HTML.
3. Ningún texto de la landing anuncia funciones que no existen (sin "AI Insights" mientras 035-039
   estén pendientes).
4. `gate.mjs` de la skill termina en `GATE: PASS` u `GATE: OPEN` sobre la landing (dev server), o
   cada FAIL restante queda justificado en `.taste-skill/waivers.json` y en el reporte.
5. `copy-lint.mjs --kind software` sin FAIL en la landing.
6. Geist es la fuente aplicada (o el par tipográfico repartido); no queda Arial en `body`.
7. No queda ningún emoji como ícono en el sidebar.
8. Todos los botones del sitio salen de un solo componente `Button` con un solo par de estilos.
9. Foco visible en todos los controles; navegación con Tab llega primero al skip link en la landing.
10. Con `prefers-reduced-motion: reduce` nada se anima y nada queda oculto.
11. Landing usable sin scroll horizontal a 1440, 1024, 768, 390 y 320 px.
12. `npm run lint`, `npm run test:run` y `npm run build` pasan.
13. Ninguna ruta, prop pública de componentes de datos ni llamada a API cambia de comportamiento.
