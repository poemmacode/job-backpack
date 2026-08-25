# 029 - Resume Versions - Tasks

## Phase 1: Database Schema

- [x] 1.1 Crear migración Prisma para modelo ResumeVersion
- [x] 1.2 Agregar relación resumeVersionId en modelo Application
- [x] 1.3 Ejecutar migración
- [x] 1.4 Generar cliente Prisma

## Phase 2: Repository Layer

- [x] 2.1 Crear repository resume-versions.ts
- [x] 2.2 Implementar createResumeVersion
- [x] 2.3 Implementar getResumeVersionsByUser
- [x] 2.4 Implementar getResumeVersionById
- [x] 2.5 Implementar updateResumeVersion
- [x] 2.6 Implementar deleteResumeVersion
- [x] 2.7 Implementar setDefaultResumeVersion
- [x] 2.8 Implementar cloneResumeVersion
- [x] 2.9 Implementar searchResumeVersions
- [x] 2.10 Implementar getResumeVersionsByTags

## Phase 3: Storage Integration

- [x] 3.1 Configurar bucket 'resumes' en Supabase Storage
- [x] 3.2 Implementar uploadResumeFile
- [x] 3.3 Implementar deleteResumeFile
- [x] 3.4 Implementar getResumeFileUrl
- [x] 3.5 Validar tipos de archivo permitidos
- [x] 3.6 Validar tamaño máximo de archivo

## Phase 4: Service Layer

- [x] 4.1 Crear servicio resume-versions.ts
- [x] 4.2 Implementar createResumeVersion con validación
- [x] 4.3 Implementar updateResumeVersion con validación
- [x] 4.4 Implementar deleteResumeVersion con limpieza
- [x] 4.5 Implementar cloneResumeVersion
- [x] 4.6 Implementar toggleDefaultVersion
- [x] 4.7 Implementar associateResumeToApplication

## Phase 5: Server Actions

- [x] 5.1 Crear actions resume-versions.ts
- [x] 5.2 Implementar createResumeVersion action
- [x] 5.3 Implementar updateResumeVersion action
- [x] 5.4 Implementar deleteResumeVersion action
- [x] 5.5 Implementar cloneResumeVersion action
- [x] 5.6 Implementar uploadResumeFile action
- [x] 5.7 Implementar setDefaultResumeVersion action

## Phase 6: Types and Schemas

- [x] 6.1 Crear types resume-versions.ts
- [x] 6.2 Crear schemas resume-versions.ts con Zod
- [x] 6.3 Definir tipos para CreateResumeVersion
- [x] 6.4 Definir tipos para UpdateResumeVersion
- [x] 6.5 Definir tipos para ResumeVersionFilters

## Phase 7: UI Components - Resume Versions

- [x] 7.1 Crear ResumeVersionList component
- [x] 7.2 Crear ResumeVersionCard component
- [x] 7.3 Crear ResumeVersionForm component
- [x] 7.4 Crear ResumeVersionBadge component
- [x] 7.5 Crear useResumeVersions hook
- [x] 7.6 Implementar búsqueda por nombre
- [x] 7.7 Implementar filtrado por tags
- [x] 7.8 Implementar paginación

## Phase 8: UI Components - Application Integration

- [x] 8.1 Crear ResumeVersionSelector component
- [x] 8.2 Integrar selector en ApplicationForm
- [x] 8.3 Mostrar badge en ApplicationCard
- [x] 8.4 Mostrar versión en ApplicationDetail
- [x] 8.5 Actualizar ApplicationFilters

## Phase 9: Pages

- [x] 9.1 Crear página /dashboard/resumes
- [x] 9.2 Crear página /dashboard/resumes/[id]
- [x] 9.3 Implementar routing
- [x] 9.4 Agregar navegación en sidebar

## Phase 10: Testing

- [x] 10.1 Tests unitarios para repository
- [x] 10.2 Tests de integración para actions
- [x] 10.3 Tests de componentes UI
- [x] 10.4 Tests de schemas Zod

## Phase 11: Documentation

- [x] 11.1 Actualizar README con nueva feature
- [x] 11.2 Documentar API de server actions
- [x] 11.3 Documentar modelos de datos

## Phase 12: Final Verification

- [x] 12.1 Ejecutar lint
- [x] 12.2 Ejecutar tests
- [x] 12.3 Verificar build
- [x] 12.4 Actualizar roadmap.md
- [x] 12.5 Hacer commit y push
