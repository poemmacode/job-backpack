# 029 - Resume Versions - Specification

## Overview

Sistema para gestionar múltiples versiones de CVs/resumes. Los usuarios pueden crear diferentes versiones de su CV, personalizarlas para distintos tipos de vacantes, y asociar cada versión a una aplicación específica para mantener un registro de qué CV fue enviado a cada empresa.

## Goals

- Crear múltiples versiones de CV/resume
- Editar y clonar versiones existentes
- Asociar una versión específica de CV a una aplicación
- Mantener historial de qué CV se envió a cada empresa
- Organizar versiones con tags o categorías
- Gestionar archivos de CV en Supabase Storage

## User Stories

1. Como usuario, quiero crear una nueva versión de mi CV
2. Como usuario, quiero editar una versión existente de mi CV
3. Como usuario, quiero clonar una versión para crear una variación
4. Como usuario, quiero subir un archivo PDF/DOC como versión de CV
5. Como usuario, quiero ver todas mis versiones de CV
6. Como usuario, quiero asociar una versión de CV a una aplicación
7. Como usuario, quiero ver qué CV envié a cada empresa
8. Como usuario, quiero eliminar una versión de CV que ya no necesito
9. Como usuario, quiero buscar versiones por nombre o tags
10. Como usuario, quiero marcar una versión como "default"

## Scope

### Incluido

- Modelo ResumeVersion en Prisma
- CRUD de versiones de CV
- Upload de archivos (PDF, DOC, DOCX)
- Storage en Supabase Storage
- Tags/categorías para organizar versiones
- Asociación de versión a aplicación
- UI para gestión de versiones
- Selector de versión al crear/editar aplicación
- Indicador de qué CV se envió en cada aplicación

### No incluido

- Editor de CV online
- Generación de CV con templates
- AnálisisATS de CVs
- Comparación entre versiones
- Exportación a diferentes formatos
- Sincronización con LinkedIn
- CVs multilingües

## Acceptance Criteria

- [ ] Modelo ResumeVersion creado en Prisma
- [ ] Crear nueva versión de CV con nombre y archivo
- [ ] Editar nombre y tags de una versión
- [ ] Clonar una versión existente
- [ ] Subir archivo PDF/DOC/DOCX como CV
- [ ] Listar todas las versiones del usuario
- [ ] Buscar versiones por nombre
- [ ] Filtrar versiones por tags
- [ ] Marcar una versión como default
- [ ] Eliminar una versión (con confirmación)
- [ ] Asociar versión a aplicación al crear/editar
- [ ] Ver qué CV se envió en cada aplicación
- [ ] Selector de versión en formulario de aplicación
- [ ] Validar tipo y tamaño de archivo
- [ ] Mostrar errores de upload

## Technical Notes

- Extender modelo Attachment existente o crear modelo dedicado
- Usar Supabase Storage bucket 'resumes'
- Tags como array de strings en el modelo
- Relación many-to-one entre ResumeVersion y Application
- Server actions para CRUD
- Validación con Zod
- UI en sección dedicada del dashboard
