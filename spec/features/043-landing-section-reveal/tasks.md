# Tasks — Feature 043: Landing Section Reveal

## Estado: Completado

Aprobado el 2026-12-19: reemplazar en la landing la regla de 041 "nothing moves because the page
scrolled"; intensidad media.
Worktree: `../job-backpack-043-section-reveal` (rama `feat/043-landing-section-reveal`).

---

- [x] **1. Script y montaje**
  - [x] `reveal.ts` con `startReveal()` (salidas tempranas, marcar lo visible al montar, retrasos, una vez por visita, limpieza)
  - [x] `SectionReveal.tsx` y montaje en `page.tsx`

- [x] **2. CSS**
  - [x] Estados oculto/visible, `@keyframes lp-reveal` (16px, 600ms, `--m-ease-enter`), `@media print`

- [x] **3. Marcado**
  - [x] `data-reveal` en Tracker, Resumes, Follow-up, Extension, Questions y el cierre (26 bloques; no en Hero ni Analytics)

- [x] **4. Tests**
  - [x] `reveal.test.ts` (7 tests): lo visible al montar, retrasos, salidas tempranas, limpieza

- [x] **5. Verificación en el navegador** (Chrome headless por CDP con user agent de escritorio, 13/13)
  - [x] Orden y retrasos de 80ms por sección; sin repetición al volver a subir
  - [x] Lo visible al cargar (recarga a media página) no se oculta; reduced motion con todo visible
  - [x] Hover de las tarjetas de Follow-up; Hero y Analytics sin `data-reveal`; sin scroll horizontal a 320 px
  - Nota: al cargar `/#questions`, el scroll suave de la 042 baja desde arriba, así que el contenido de
    Questions entra animado al llegar (nunca se mostró antes de ocultarse: no hay parpadeo)

- [x] **6. Calidad**
  - [x] `npm run lint` (0 errores; 2 warnings que ya existían)
  - [x] `npm run test:run` (32/32)
  - [x] `npm run build`

- [x] **7. Documentación y cierre**
  - [x] README: excepción a la regla de movimiento de 041
  - [x] Fila 043 en `roadmap.md`
  - [x] Marcar tareas, commit `feat: add landing section reveal (Feature 043)` y push
