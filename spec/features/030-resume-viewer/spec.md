# 030 - Resume Viewer & Application Linking - Specification

## Overview

Extensión de la feature 029 (Resume Versions) para permitir visualizar las versiones de CV subidas y gestionar la asociación entre versiones de CV y aplicaciones existentes.

## Goals

- Visualizar el archivo de cada versión de CV (abrir en nueva pestaña)
- Mostrar qué versión de CV se asoció a cada aplicación
- Cambiar la versión de CV asociada a una aplicación existente

## User Stories

1. Como usuario, quiero abrir el archivo de una versión de CV para revisarlo
2. Como usuario, quiero ver en el detalle de una aplicación qué CV envié
3. Como usuario, quiero cambiar el CV asociado a una aplicación existente

## Scope

### Incluido

- Botón "View" en ResumeVersionCard que abre el archivo en nueva pestaña
- Sección de ResumeVersion en la página de detalle de aplicación
- Server action para actualizar resumeVersionId en una aplicación existente
- Selector dropdown para cambiar versión de CV en aplicación existente

### No incluido

- Visor PDF inline (iframe/embed)
- Editor de CV
- Historial de cambios de versión
- Notificación al cambiar versión

## Acceptance Criteria

- [ ] Botón "View" en cada ResumeVersionCard abre el archivo en nueva pestaña
- [ ] Application detail page muestra la versión de CV asociada
- [ ] Si no hay versión asociada, muestra mensaje "No resume attached"
- [ ] Selector dropdown permite cambiar la versión de CV
- [ ] Cambio de versión actualiza la aplicación correctamente
- [ ] Se muestra confirmación visual del cambio

## Technical Notes

- Usar `<a target="_blank">` para abrir PDF (sin dependencias adicionales)
- Reutilizar ResumeVersionSelector existente o crear variante para application detail
- Server action `updateApplicationResumeVersionAction` con ownership check
- Incluir `resumeVersion` en el query de `getApplication`
