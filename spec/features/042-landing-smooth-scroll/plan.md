# Plan — Feature 042: Landing Smooth Scroll

## Enfoque

Resolverlo con CSS nativo (`scroll-behavior` + `scroll-padding-top`), limitado a la landing, y solo
agregar JS donde el CSS no alcanza (el panel móvil). Sin dependencias nuevas; respeta
`tech-stack.md` (Next.js App Router, Tailwind v4, CSS propio de la landing).

### Por qué CSS y no `scrollIntoView` por JS

- Los enlaces ya son `<a href="#id">`: el navegador maneja el hash, el historial y la carga directa
  de `/#id`.
- `scroll-padding-top` corrige el nav fijo también para el foco por teclado y para el skip link.
- El bloque `prefers-reduced-motion` de `globals.css` ya anula `scroll-behavior`.

### Limitarlo a la landing

Next.js (App Router) avisa que `scroll-behavior: smooth` global en `html` hace que la navegación entre
rutas también se anime. Para evitarlo, la regla vive en `landing.css` y se activa solo cuando la página
tiene el nav de la landing:

```css
html:has(.lp-nav) {
  scroll-behavior: smooth;
  scroll-padding-top: var(--nav);
}
```

`landing.css` solo se importa en `src/app/page.tsx`, y `:has(.lp-nav)` evita que la regla afecte otra
ruta si la hoja se queda cargada después de una navegación en el cliente. Además, según la guía de
actualización de Next 16, `data-scroll-behavior="smooth"` en `<html>` hace que Next fuerce el salto
instantáneo en los cambios de ruta: se agrega como respaldo en `layout.tsx`.

### Panel móvil

`onClick={() => setOpen(false)}` desmonta `lp-sheet` en el mismo click del enlace, y un enlace
desconectado del documento no navega. Por eso los enlaces del panel hacen `preventDefault`, cierran el
panel y en el siguiente frame llaman a `scrollToSection(id)` (`src/features/landing/scroll.ts`):
`scrollIntoView({ block: 'start' })` sin `behavior`, así hereda el `scroll-behavior` del CSS (suave, o
inmediato con reduced motion), más `history.pushState` del hash para que Atrás siga funcionando.

### Enlace activo

`src/features/landing/hooks/useActiveSection.ts`: un `IntersectionObserver` con
`rootMargin: -(--nav + 1)px 0 -60% 0` (una franja desde el borde del nav hasta el 40% del viewport).
El enlace activo es la primera sección del menú, en orden de página, que cruza la franja; `null` en el
hero o en secciones que el menú no lista (Follow-up). El enlace lleva `aria-current="location"` y
`landing.css` lo pinta con `--accent` y el subrayado completo, en el nav y en el panel móvil.

### Archivos

| Archivo | Cambio |
| --- | --- |
| `src/features/landing/landing.css` | Regla `html:has(.lp-nav)` |
| `src/app/layout.tsx` | `data-scroll-behavior="smooth"` en `<html>` |
| `src/features/landing/components/LandingNav.tsx` | Enlaces del panel móvil y `aria-current` |
| `src/features/landing/scroll.ts` | `scrollToSection()` |
| `src/features/landing/hooks/useActiveSection.ts` | Sección visible |
| `src/features/landing/__tests__/components/LandingNav.test.tsx` | Tests: los `href`, el enlace activo y un click en el panel (cierra, hace scroll, actualiza el hash) |
| `README.md` / docs | Nota breve sobre el scroll de la landing |
| `spec/constitution/roadmap.md` | Fila 042 |

## Riesgos

- `globals.css` define `scroll-behavior: auto` en `html`: la regla nueva tiene mayor especificidad
  (`html:has(...)`), así que gana sin `!important`. El bloque de reduced motion usa `!important` y
  sigue ganando.
- Si se abre el panel móvil, `--nav` cambia a 56px: el offset lo hereda automáticamente.

## Verificación

- `npm run lint`, `npm test`, `npm run build`.
- Manual en `npm run dev`: desktop 1440, móvil 390, `/#analytics` directo, Atrás, reduced motion
  emulado en DevTools, landing → `/login`.
