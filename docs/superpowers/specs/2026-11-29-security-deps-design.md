# Seguridad y dependencias — diseño corto

Fecha: 2026-11-29 · Etapa 1 de la mejora del sitio (después: decisión Nuxt/Astro, refactor y rediseño).

## Intención
El sitio de Asesorías Integrales sigue activo y busca clientes. Hay ~60 alertas de seguridad abiertas
(Dependabot no logra abrir PRs de arreglo con pnpm). Cerrarlas sin cambiar el comportamiento del sitio.

## Objetivos / no objetivos
- Objetivo: `nuxt` y módulos a su última versión; `pnpm audit` limpio o con excepciones justificadas.
- No objetivo: refactor, rediseño o migración a Astro (etapas siguientes).
- Anti-objetivo: que alguna de las 5 páginas cambie de aspecto o se rompa.

## Enfoques
1. **Actualizar Nuxt + módulos y `overrides` para lo transitivo restante** — elegido: corrige la única
   dependencia directa vulnerable (`nuxt`) y la mayoría de transitivas de golpe.
2. Solo `overrides` sin subir Nuxt — descartado: deja `nuxt` vulnerable.
3. Esperar a la migración a Astro — descartado: deja el sitio vulnerable mientras tanto.

## Diseño
- Rama `fix/security-deps`.
- Subir dependencias a latest, regenerar lockfile, limpiar `minimumReleaseAgeExclude` obsoleto.
- `overrides` mínimos en `pnpm-workspace.yaml`, cada uno comentado con la alerta que cierra.
- Verificación: `pnpm audit`, `pnpm generate`, `pnpm preview` y revisión manual de las 5 páginas.

## Queda al implementador
Versiones exactas de los overrides y si `@nuxt/devtools` duplicado se quita del array de módulos
(se quita: `devtools: { enabled: true }` ya lo activa).
