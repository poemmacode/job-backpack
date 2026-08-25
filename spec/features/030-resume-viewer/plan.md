# 030 - Resume Viewer & Application Linking - Plan

## Architecture Decision

Extender la feature existente de Resume Versions con funcionalidad de visualización y vinculación a aplicaciones. No se requieren nuevas dependencias ni modelos de datos.

## Changes

### 1. ResumeVersionCard — Add "View" link

Agregar un enlace `<a>` con `target="_blank"` que abra `resumeVersion.url` en nueva pestaña.

**File:** `src/features/resume-versions/components/ResumeVersionCard.tsx`

### 2. Application Repository — Include resumeVersion

Agregar `resumeVersion: true` al include de `getApplication` para que el detalle de la aplicación incluya la versión de CV asociada.

**File:** `src/features/applications/repositories/applications.ts`

### 3. Application Actions — Add updateResumeVersion

Crear `updateApplicationResumeVersionAction` que valide ownership y actualice `resumeVersionId`.

**File:** `src/features/applications/actions/applications.ts`

### 4. ResumeVersionSection — New component

Componente cliente que muestra:
- La versión de CV actual (con badge y link de descarga)
- Dropdown para cambiar la versión
- Botón para guardar el cambio

**File:** `src/features/applications/components/ResumeVersionSection.tsx` (nuevo)

### 5. Application Detail Page — Add section

Insertar `ResumeVersionSection` entre la información del job y las notas.

**File:** `src/app/dashboard/applications/[id]/page.tsx`

## Implementation Steps

1. Agregar link "View" en ResumeVersionCard
2. Actualizar getApplication para incluir resumeVersion
3. Crear updateApplicationResumeVersionAction
4. Crear componente ResumeVersionSection
5. Integrar ResumeVersionSection en application detail page

## Dependencies

- Ninguna nueva. Reutiliza componentes y server actions existentes.
