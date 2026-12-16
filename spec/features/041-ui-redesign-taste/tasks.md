# Tasks — Feature 041: UI Redesign (taste-skill)

## Estado: Completado

Aprobado con las opciones recomendadas: (1) skill completa en la landing y capa de sistema en auth y
dashboard, (2) el kit portado a tokens de Tailwind y componentes React con la capa de movimiento copiada,
(3) sin fotografías.

---

- [x] **1. Preparación**
  - [x] Agregar `.taste-skill/chrome-*` y `shots/` a `.gitignore`
  - [x] Levantar `npm run dev` y armar el gate (`gate.mjs --start http://localhost:3000/ …`)

- [x] **2. Copy y reparto**
  - [x] Fact sheet y voice card en `plan.md`
  - [x] Escribir el copy de la landing (inglés) y pasar `copy-lint.mjs --kind software` (0 FAIL, 0 WARN)
  - [x] Repartir hero, paleta, par tipográfico, momentos, nav, footer, cierre, ritmo, botones, marca
  - [x] Registrar el reparto en `plan.md` → "Reparto"

- [x] **3. Sistema de diseño**
  - [x] Tokens en `globals.css` (`@theme`), quitar Arial y `!important` de inputs
  - [x] Fuentes en `layout.tsx` con `next/font`, `theme-color` y metas `page-type` / `site-kind`
  - [x] `Button` con un solo par de estilos, hover, presión y foco (misma API) + `buttonClassName`
  - [x] Familia única de tarjeta (`bg-card`, `border-line`, `rounded-xl`) — los colores de estado de
        `StatusBadge` se mantienen (amarillo/verde/rojo) porque codifican el estado
  - [x] `prefers-reduced-motion`
  - [x] (Decisión 2) Copiar `motion.css` / `motion.js` a `public/assets/motion/`

- [x] **4. Landing**
  - [x] Navbar repartida con skip link y menú móvil con estado
  - [x] Hero repartido con entrada única y acción principal a `/signup`
  - [x] App-frame con UI de Job Backpack (lista + postulación abierta) en HTML
  - [x] Secciones de funciones existentes (1–2 pantallas cada una)
  - [x] Momento repartido (`line-carries-colour` en analytics)
  - [x] Cierre y footer repartidos
  - [x] Quitar "AI Insights" y cualquier función inexistente

- [x] **5. Auth**
  - [x] Login, signup y forgot-password con tokens, campos y foco del sistema

- [x] **6. Dashboard (capa de sistema)**
  - [x] Set de íconos SVG en `src/components/icons/` y sidebar sin emojis
  - [x] Tokens en dashboard, jobs, applications, kanban
  - [x] Tokens en recruiters, resumes, search-profiles, notes, attachments
  - [x] Tokens en activity, analytics, profile, search, extension
  - [x] 42 botones sueltos pasados a `buttonClassName`; enlaces que envolvían un `<Button>` ahora son un
        solo enlace con estilo de botón

- [x] **7. Revisión con la skill**
  - [x] `copy-lint`, `consistency.mjs`, `check.mjs`, `shoot.mjs` (1440/390), `perf.mjs` (build de producción: 0 FAIL)
  - [x] `gate.mjs` hasta `GATE: PASS` (ronda 3 de 3), sin waivers
  - [x] Revisión de `/login` en el navegador (1440 y 390)
  - [ ] Revisión del dashboard en el navegador — pendiente: requiere iniciar sesión con una cuenta real

- [x] **8. Calidad**
  - [x] `npm run lint` (0 errores; 2 avisos previos: `_props` en Sidebar, `waitFor` en un test)
  - [x] `npm run test:run` (22/22)
  - [x] `npm run build`

- [x] **9. Documentación y cierre**
  - [x] README: sistema de diseño y cómo correr el gate de la skill
  - [x] Roadmap: 041 completado; ideas futuras
  - [x] Marcar tareas completadas
  - [x] Commit `feat: add ui redesign with taste-skill (Feature 041)` y push
