# Tasks — Feature 042: Landing Smooth Scroll

## Estado: Completado

Aprobado el 2026-12-19 con la tarea opcional 7 (resaltar el enlace activo).
Worktree: `../job-backpack-042-smooth-scroll` (rama `feat/042-landing-smooth-scroll`).

---

- [x] **1. Scroll suave limitado a la landing**
  - [x] Agregar la regla `html:has(.lp-nav)` (`scroll-behavior: smooth`, `scroll-padding-top: var(--nav)`) en `landing.css`
  - [x] Confirmar en la documentación de Next 16 si hace falta `data-scroll-behavior="smooth"` → se agregó en
        `layout.tsx` como respaldo (Next fuerza el salto instantáneo en los cambios de ruta)

- [x] **2. Panel móvil**
  - [x] Verificar en el navegador a 390 px → un enlace que se desmonta en el mismo click no navega
  - [x] Cerrar el panel y luego llamar a `scrollToSection()` (`scrollIntoView` + `pushState`, respeta reduced motion vía CSS)

- [x] **3. Tests**
  - [x] Test de `LandingNav`: los enlaces apuntan a `#tracker`…`#questions` y un click en el panel lo cierra,
        hace scroll y actualiza el hash

- [x] **4. Verificación manual** (Chrome headless por CDP, 13/13 checks)
  - [x] Desktop: scroll suave, la sección queda debajo del nav, el hash se actualiza
  - [x] `/#extension` directo y el botón Atrás
  - [x] Reduced motion emulado: salto inmediato
  - [x] `/login` conserva `scroll-behavior: auto`

- [x] **5. Calidad**
  - [x] `npm run lint` (0 errores; 2 warnings que ya existían)
  - [x] `npm test` (25/25)
  - [x] `npm run build`

- [x] **6. Documentación y cierre**
  - [x] Nota en README sobre el scroll de la landing
  - [x] Fila 042 en `roadmap.md` (se quitó la idea futura equivalente)
  - [x] Marcar tareas, commit `feat: add landing smooth scroll (Feature 042)` y push

- [x] **7. Resaltar el enlace activo** con `IntersectionObserver` (`useActiveSection`, `aria-current="location"`)
  - [x] Test del enlace activo
