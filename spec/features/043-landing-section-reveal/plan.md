# Plan — Feature 043: Landing Section Reveal

## Enfoque

`IntersectionObserver` + animación CSS, sin dependencias. Las secciones siguen siendo componentes de
servidor; solo se les agrega el atributo `data-reveal`. Un componente cliente sin UI arranca el
observador.

### Marcado

`data-reveal` en cada elemento de la tabla de `spec.md` (título, texto, `lp-facts`, `lp-frame` /
`lp-fill`, cada `lp-card`, el panel y cada `li` de `lp-faq`, y título, nota y botón del cierre).

### Script (`src/features/landing/reveal.ts`)

`startReveal(root = document): () => void`

1. Sale sin hacer nada si: no hay `IntersectionObserver`, `prefers-reduced-motion: reduce`,
   `<html data-motion="off">`, o HeadlessChrome sin `data-motion="live"`.
2. Marca como `is-shown` (visible, sin animación) lo que ya está en pantalla al montar, y **luego**
   agrega `html.lp-reveal` (la clase que oculta lo pendiente). Así lo visible al cargar no parpadea.
3. Observa el resto (`rootMargin: 0px 0px -10% 0px`). En cada aviso del observador, ordena por
   posición en el documento los elementos que entran juntos y les da
   `--reveal-delay: i × 80ms` (con un máximo de 480ms). Les agrega `is-revealed` y deja de observarlos
   (una vez por visita).
4. La limpieza desconecta el observador y quita `html.lp-reveal` (navegación a otra ruta).

### CSS (`landing.css`)

```css
html.lp-reveal [data-reveal]:not(.is-revealed):not(.is-shown) { opacity: 0; transform: translateY(16px); }
html.lp-reveal [data-reveal].is-revealed {
  animation: lp-reveal 600ms var(--m-ease-enter) backwards;
  animation-delay: var(--reveal-delay, 0ms);
}
```

- `backwards` (y no `both`): al terminar, la animación deja de aplicar `transform`, así que el hover
  de las tarjetas (`motion.css`) vuelve a funcionar.
- `@media print` muestra todo. Reduced motion ya queda cubierto por el paso 1, y además
  `globals.css` acorta cualquier animación.

### Montaje

`src/features/landing/components/SectionReveal.tsx` (`'use client'`, devuelve `null`) llama a
`startReveal()` en `useEffect`. Se monta en `src/app/page.tsx`, junto al loader de momentos.

### Archivos

| Archivo | Cambio |
| --- | --- |
| `src/features/landing/reveal.ts` | `startReveal()` |
| `src/features/landing/components/SectionReveal.tsx` | Montaje cliente |
| `src/features/landing/components/{Tracker,Resumes,FollowUp,Extension,Questions}Section.tsx`, `ClosingFooter.tsx` | `data-reveal` |
| `src/features/landing/landing.css` | Estados y `@keyframes lp-reveal` |
| `src/app/page.tsx` | `<SectionReveal />` |
| `src/features/landing/__tests__/reveal.test.ts` | Tests |
| `README.md` | Nota sobre la excepción a la regla de movimiento de 041 |
| `spec/constitution/roadmap.md` | Fila 043 |

## Riesgos

- **Parpadeo al cargar**: lo cubre el paso 2 (marcar lo visible antes de ocultar).
- **Contenido oculto si el JS falla**: el estado oculto depende de `html.lp-reveal`, que solo agrega el
  script.
- **Conflicto con el momento de Analytics**: Analytics no lleva `data-reveal`.

## Verificación

- Unit: lo visible al montar no se oculta; lo que entra recibe `is-revealed` con retrasos crecientes;
  reduced motion, `data-motion="off"` y HeadlessChrome no agregan `lp-reveal`; la limpieza quita la
  clase.
- Navegador (CDP, con un user agent que no sea headless): orden y retrasos por sección, sin repetición,
  `/#questions` sin parpadeo, reduced motion, hover de tarjeta, sin scroll horizontal a 320 px.
- `npm run lint`, `npm run test:run`, `npm run build`.
