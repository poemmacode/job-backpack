# Feature 042 — Landing Smooth Scroll

## Resumen

Al hacer click en un elemento del menú de la landing (`LandingNav`: Tracker, Resumes, Analytics,
Extension, Questions), la página salta de golpe a la sección. Además, como el nav es `position: fixed`
y `html` tiene `scroll-padding-top: 0`, el encabezado de la sección queda tapado por el nav.

Esta feature hace que la navegación a secciones sea una transición suave y que la sección quede
visible justo debajo del nav.

## Estado actual (verificado en `6e7eb92`, Feature 041)

- `src/features/landing/components/LandingNav.tsx`: enlaces `<a href="#id">` en el nav (desktop) y en
  el panel móvil `lp-sheet`.
- `src/app/globals.css`: `html { scroll-padding-top: 0; scroll-behavior: auto; }`.
- `--nav` vale 72px (56px en pantallas pequeñas).
- El bloque `prefers-reduced-motion` de `globals.css` ya fuerza `scroll-behavior: auto`.

## Objetivo

- Transición de scroll suave al navegar a una sección de la landing.
- El título de la sección queda visible, no oculto debajo del nav fijo.

## Alcance

### Incluido

- Scroll suave para todos los enlaces internos `#id` de la landing: los cinco del nav, los del panel
  móvil, el logo y el skip link (`#top`), y los del footer (`#questions`, `#top`).
- Desplazamiento de compensación igual a `--nav` para que la sección arranque debajo del nav.
- En móvil: al tocar un enlace, el panel `lp-sheet` se cierra y la página se desplaza suavemente a la
  sección.
- El hash de la URL se actualiza (`/#resumes`) y el botón Atrás del navegador sigue funcionando.
- Cargar `/#resumes` directamente deja la sección visible debajo del nav.
- Con `prefers-reduced-motion: reduce` el salto es inmediato, sin animación.
- Resaltar el enlace de la sección visible (nav y panel móvil) mientras se hace scroll, con
  `aria-current="location"` (aprobado junto con la feature).

### Excluido

- Cambios en el dashboard o en `Navbar.tsx` (el scroll del resto de la app no cambia).
- Nuevos elementos de menú o cambios de copy.
- Animaciones de entrada de las secciones (ya las maneja `motion.js` de Feature 041).
- Nuevas dependencias.

## Criterios de aceptación

1. Click en cualquier enlace del nav desktop: la página se desplaza suavemente a la sección y su
   título queda completo debajo del nav.
2. En móvil (390 px): el panel se cierra y la página se desplaza suavemente a la sección.
3. La URL muestra el hash de la sección; Atrás regresa a la posición anterior.
4. Entrar a `/#analytics` deja la sección visible debajo del nav.
5. Con `prefers-reduced-motion: reduce` el desplazamiento es inmediato.
6. La navegación entre rutas (landing → `/login`, dashboard) no hereda el scroll suave.
7. El enlace de la sección visible se resalta en el nav; ninguno se resalta en el hero.
8. Lint, tests y build pasan.

## Decisiones

- Aprobado el 2026-12-19, incluido el resaltado del enlace activo.
