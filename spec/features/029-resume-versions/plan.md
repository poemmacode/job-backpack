# 029 - Resume Versions - Plan

## Architecture Decision

Crear un modelo dedicado `ResumeVersion` en lugar de extender el modelo `Attachment` existente. Esto permite:

1. Metadata específica para CVs (tags, isDefault)
2. Relación directa con Applications
3. Mejor organización y consultas
4. Separación de responsabilidades

## Data Model

### ResumeVersion

```prisma
model ResumeVersion {
  id          String      @id @default(uuid())
  name        String
  url         String
  size        Int
  type        String
  tags        String[]
  isDefault   Boolean     @default(false)
  userId      String
  user        User        @relation(fields: [userId], references: [id])
  applications Application[]
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt

  @@index([userId])
  @@index([isDefault])
}
```

### Application (modificación)

Agregar relación con ResumeVersion:

```prisma
model Application {
  // ... campos existentes
  resumeVersionId String?
  resumeVersion   ResumeVersion? @relation(fields: [resumeVersionId], references: [id])
}
```

## Feature Structure

```
features/resume-versions/
├── components/
│   ├── ResumeVersionList.tsx
│   ├── ResumeVersionCard.tsx
│   ├── ResumeVersionForm.tsx
│   ├── ResumeVersionSelector.tsx
│   └── ResumeVersionBadge.tsx
├── actions/
│   └── resume-versions.ts
├── repositories/
│   └── resume-versions.ts
├── hooks/
│   └── useResumeVersions.ts
├── schemas/
│   └── resume-versions.ts
├── types/
│   └── resume-versions.ts
└── index.ts
```

## Pages

### /dashboard/resumes
- Lista de todas las versiones de CV
- Botón para crear nueva versión
- Búsqueda y filtrado por tags
- Opción de marcar como default

### /dashboard/resumes/[id]
- Detalle de la versión
- Editar nombre y tags
- Cambiar archivo
- Ver aplicaciones asociadas

### Selector en formulario de aplicación
- Dropdown para seleccionar versión de CV
- Mostrar badge con nombre de versión seleccionada

## Implementation Steps

1. **Database Schema**
   - Crear migración con modelo ResumeVersion
   - Agregar relación en Application

2. **Repository Layer**
   - CRUD operations
   - Búsqueda y filtrado
   - Gestión de archivos en Storage

3. **Service Layer**
   - Validación de negocio
   - Lógica de default version
   - Asociación con applications

4. **Server Actions**
   - createResumeVersion
   - updateResumeVersion
   - deleteResumeVersion
   - cloneResumeVersion
   - uploadResumeFile

5. **UI Components**
   - Lista de versiones
   - Formulario de creación/edición
   - Selector para applications
   - Badge para mostrar versión asociada

6. **Integration**
   - Actualizar formulario de Application
   - Mostrar versión en ApplicationCard
   - Actualizar ApplicationDetail

7. **Testing**
   - Tests unitarios para repository
   - Tests de integración para actions
   - Tests de componentes UI

## Dependencies

- Supabase Storage (ya configurado)
- Prisma (ya configurado)
- Zod (ya configurado)
- No se requieren nuevas dependencias

## Risks

- **Storage quotas**: Monitorear uso de Supabase Storage
- **File size limits**: Validar límites de 10MB por archivo
- **Performance**: Indexar queries frecuentes
