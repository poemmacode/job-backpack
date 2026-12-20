# Feature 043 — Landing Section Reveal

## Resumen

Hoy el contenido de las secciones de la landing aparece estático: al llegar a una sección (con el
scroll suave de la Feature 042 o haciendo scroll), el título, el texto y los marcos del producto ya
están ahí. Esta feature agrega una animación de entrada al contenido de cada sección cuando aparece en
pantalla.

## Cambio de regla (decisión 2026-12-19)

La capa de movimiento de la Feature 041 (`public/assets/motion/motion.css`) dice: "nothing moves
because the page scrolled", y solo permite el momento `line-carries-colour` en Analytics. Esta feature
**reemplaza esa regla para la landing**: el contenido de las secciones entra al aparecer en pantalla.
El kit de `public/assets/` no se modifica; la excepción vive en `src/features/landing/`.

## Animación (intensidad media, aprobada)

- El título (`h2`) y el texto de la sección suben unos 16px y aparecen (opacidad 0 → 1) en unos 600ms,
  con la curva de entrada del sistema (`--m-ease-enter`).
- Después entran los marcos del producto, las tarjetas, las listas de datos y las preguntas, uno tras
  otro, con unos 80ms de diferencia.
- Cada elemento entra **una sola vez por visita**; al volver a subir no se repite.

## Alcance

### Incluido

| Sección | Elementos que entran, en orden |
| --- | --- |
| Tracker | título, texto, marco de la app |
| Resumes | título, texto, datos, marco |
| Follow-up | título, texto, las 3 tarjetas |
| Extension | título, texto, datos, marco |
| Questions | título, texto, panel, las 4 preguntas |
| Cierre (`#contact`) | título, nota, botón |

- Funciona igual al llegar desde el menú (Feature 042) que haciendo scroll.
- Lo que ya está en pantalla al cargar la página (por ejemplo `/#questions`) aparece sin ocultarse
  primero.

### Excluido

- **Hero**: ya tiene su propia entrada (Feature 041).
- **Analytics**: ya tiene el momento `line-carries-colour`; no se anima dos veces.
- El footer oscuro (enlaces y marca), el dashboard y el resto de rutas.
- Cambios de copy, layout o en `public/assets/`.
- Nuevas dependencias.

## Accesibilidad y casos límite

- Con `prefers-reduced-motion: reduce` nada se oculta ni se mueve.
- Sin JavaScript, todo el contenido es visible (el estado oculto solo existe si el script lo activa).
- `<html data-motion="off">` apaga la animación, igual que el resto de la capa de movimiento.
- En capturas headless (HeadlessChrome) todo se ve completo, salvo con `data-motion="live"`, igual
  que `motion.js`, para que las revisiones de la skill sigan viendo la página entera.
- Al imprimir, todo es visible.
- Los efectos de hover de las tarjetas siguen funcionando después de la entrada.
- No hay scroll horizontal nuevo a 1440, 1024, 768, 390 ni 320 px.

## Criterios de aceptación

1. Al llegar a cada sección de la tabla, su contenido entra en el orden indicado.
2. Volver a subir y bajar no repite la animación.
3. Cargar `/#questions` muestra la sección sin parpadeo.
4. Con reduced motion, sin JS o con `data-motion="off"`, todo el contenido está visible desde el
   inicio.
5. Hero y Analytics se comportan igual que antes.
6. El hover de las tarjetas de Follow-up sigue funcionando.
7. Lint, tests y build pasan.
