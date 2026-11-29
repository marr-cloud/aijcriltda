# Seguridad y dependencias — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Cerrar las alertas de seguridad actualizando Nuxt y módulos, sin cambios visibles en el sitio.
**Architecture:** Upgrade de dependencias directas + `overrides` puntuales en `pnpm-workspace.yaml`.
**Tech Stack:** pnpm 11, Nuxt 4, UnoCSS, Netlify (`nuxt generate`).
**Spec:** docs/superpowers/specs/2026-11-29-security-deps-design.md

## Global Constraints
- `nuxt` >= 4.7.0; módulos a latest (`@nuxt/image` 2.2.1, `@nuxtjs/color-mode` 4.1.0, `@unocss/nuxt` 66.13.0, `@vueuse/nuxt`/`@vueuse/core` 15.1.0, `@nuxt/devtools` 4.2.2).
- Versiones fijadas exactas (estilo actual del repo, sin `^`).
- Cada override comentado con el paquete/alerta que cierra.

## Review Focus
- `@vueuse` 14→15 es major: el NavBar usa `onClickOutside`/refs; menú móvil y dropdown deben seguir funcionando.
- `@nuxtjs/color-mode` minor: el toggle claro/oscuro debe persistir.
- `@nuxt/image` + `sharp`: `nuxt generate` debe producir los `<picture>` webp.
- Netlify construye con `pnpm generate`; el build debe pasar sin `minimumReleaseAgeExclude` ad-hoc.

---

### Task 1: Actualizar dependencias directas
**Files:** Modify `package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `nuxt.config.ts`
- [ ] Subir versiones (Global Constraints); `@unocss/reset` a la misma versión de `@unocss/nuxt`.
- [ ] Quitar `minimumReleaseAgeExclude` obsoleto; quitar `"@nuxt/devtools"` del array `modules`.
- [ ] `pnpm install` → sin errores.
- [ ] `pnpm generate` → éxito, `.output/public` con las 5 rutas.

### Task 2: Overrides de transitivas
**Files:** Modify `pnpm-workspace.yaml`, `pnpm-lock.yaml`
- [ ] `pnpm audit` → listar lo que sobrevive.
- [ ] Añadir `overrides` mínimos (versión parcheada según la alerta) y `pnpm install`.
- [ ] `pnpm audit` → 0 vulnerabilidades (o excepciones justificadas en el PR).
- [ ] `pnpm generate` → éxito.

### Task 3: Verificación visual y commit
- [ ] `pnpm preview`; revisar con navegador `/`, `/about`, `/services`, `/ourExperience`, `/contact`: menú móvil, dark mode, carrusel, pestañas de servicios.
- [ ] Commit `fix: actualizar dependencias y cerrar alertas de seguridad`.
