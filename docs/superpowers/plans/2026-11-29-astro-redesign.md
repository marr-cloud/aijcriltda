# Migración a Astro + rediseño — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reemplazar el sitio Nuxt por un sitio estático en Astro, rediseñado (dirección A) y orientado a WhatsApp/llamada, con logo vectorial y kit de marca.

**Architecture:** Astro estático (`output` por defecto, `build.format: 'directory'`, `trailingSlash: 'always'`). Datos de contacto, servicios y clientes en módulos TS bajo `src/data/`; las 6 páginas de servicio salen de una plantilla `[slug].astro`. Estilos con UnoCSS (`unocss/astro`). Kit de marca generado por script desde un SVG maestro. Tests con Vitest sobre los módulos de datos y sobre el HTML de `dist/`.

**Tech Stack:** Astro 7.4.x, @astrojs/sitemap 3.7.x, UnoCSS 66.13.0 (presetWind4, presetWebFonts local, presetIcons + @iconify-json/ph, transformers variant-group y directives), sharp, Vitest 5.1.x, Node 26, pnpm 12.23.0, Netlify.

**Spec:** docs/superpowers/specs/2026-11-29-astro-redesign-design.md

## Global Constraints

- Versiones exactas en `package.json` (sin `^`); `packageManager: pnpm@12.23.0`; `.node-version` 26 (ya en main).
- `site: 'https://aijcriltda.netlify.app'`, `lang="es"`.
- WhatsApp `https://wa.me/573162488507?text=<encodeURIComponent(msg)>`; teléfono `tel:+573162488507`, visible como `316 248 8507`; correo `juancrodriguez6801@gmail.com`.
- Mensaje base: `Hola, vengo de la página web y quiero información`; en servicio: `… quiero información sobre <Nombre del servicio>`.
- Nada inventado (sin años, cifras, testimonios). Textos actuales con correcciones: tildes, "Energías Peligrosas", "OHSAS".
- Sin modo oscuro, sin GitHub, sin etiquetas en inglés; redes: solo LinkedIn `https://co.linkedin.com/in/juan-carlos-rodriguez-iglesias-1066931b4`.
- Tipografías autoalojadas vía `presetWebFonts` + `createLocalFontProcessor` (Task 4), nunca CDN de Google en runtime. Iconos vía `presetIcons` (CSS puro, sin JS ni SVG sueltos).
- Astro 7 usa `compressHTML: 'jsx'`: espacios entre elementos inline se pierden; escribir `{" "}` donde haga falta.
- Commits estilo repo (español, conventional).

## Review Focus

1. Acentos/ñ en el mensaje de WhatsApp ("Formación", "Auditorías") → URL con `%C3%B3`, nunca caracteres crudos ni doble codificación. Test en Task 3.
2. URLs viejas con mayúsculas, con/sin barra (`/ourExperience`, `/ourexperience/`, `/about`) → 301 a la ruta nueva. Test en Task 6 + curl en Task 7.
3. Móvil 390 px: botón Llamar y WhatsApp visibles sin scroll en todas las páginas. Verificación en Task 7.
4. `compressHTML: 'jsx'` pegando palabras ("Llámenos al316…"). Test de texto en Task 5.
5. Ruta inexistente (`/servicios/no-existe/`) → página 404 en español con CTA. Test en Task 5.

---

### Task 1: Logo vectorial (PARADA para aprobación)

**Files:**
- Create: `brand/logo.svg`, `brand/preview/compare.html` (temporal, no se publica)
- Read: `brand/source/original-140.png`, `brand/source/openvector-trace.svg`, `brand/source/redraw-draft.svg`

**Interfaces:**
- Produces: `brand/logo.svg` — viewBox cuadrado, fondo transparente, sin texto. Consumido por Task 2.

- [ ] Redibujar a mano el SVG usando `openvector-trace.svg` como guía de forma (posición/tamaño de globo, ∫, flechas, continentes) y el estilo plano/nítido del borrador. Elementos y orientación exactos: spec § Decisiones del mantenedor → Logo. ≤ 15 KB.
- [ ] Renderizar comparación (sharp): original vs nuevo a 320 px y a 32 px, lado a lado, en el companion visual de brainstorming o en `compare.html`.
- [ ] **PARADA:** mostrar al mantenedor y esperar aprobación explícita. Iterar hasta aprobación. Ledger: `Task 1: logo aprobado (versión N)`.
- [ ] Commit `feat(brand): logo vectorial redibujado`.

### Task 2: Kit de marca

**Files:**
- Create: `scripts/brand.ts`, `brand/README.md`, `brand/logo-dark.svg` (solo si el maestro no contrasta sobre `#14532d`), `tests/brand.test.ts`
- Generated (committed): `brand/png/logo-{512,256,128,64}.png`, `public/favicon.ico`, `public/favicon.svg`, `public/apple-touch-icon.png`, `public/icon-192.png`, `public/icon-512.png`, `public/og-image.png`

**Interfaces:**
- Consumes: `brand/logo.svg`.
- Produces: archivos de `public/` anteriores (los usa `BaseLayout` en Task 3). Script: `pnpm brand` → `node scripts/brand.ts` (Node 26 ejecuta TS).

- [ ] Test `tests/brand.test.ts`: para cada archivo generado, existe y `sharp(file).metadata()` da el tamaño esperado (og 1200×630, apple 180, icons 192/512, png 512/256/128/64); `favicon.ico` empieza con bytes `00 00 01 00` y declara 3 imágenes (16/32/48).
- [ ] Run `pnpm vitest run tests/brand.test.ts` → FAIL (no existen).
- [ ] `scripts/brand.ts`: sharp rasteriza el SVG; ICO = contenedor con PNGs embebidos (cabecera ICONDIR + 3 ICONDIRENTRY, sin dependencia extra); og-image = fondo `#f8fafc`, logo a la izquierda, "Asesorías Integrales" + "Seguridad y Salud en el Trabajo" en verde oscuro (texto como SVG compuesto). Si el logo no se lee a 16/32 px, generar el favicon desde una variante simplificada `brand/logo-mark.svg` (sin continentes finos).
- [ ] Run test → PASS. `brand/README.md`: hex de colores, tipografías, cómo regenerar.
- [ ] Borrar `public/favicon.png` viejo. Commit `feat(brand): kit de marca generado desde el SVG`.

### Task 3: Scaffold Astro, datos y layout base

**Files:**
- Delete: `app/`, `nuxt.config.ts`, `tsconfig.json` (se recrea), deps de Nuxt/VueUse/color-mode/image/devtools, `overrides` que ya no apliquen (re-evaluar con `pnpm audit`).
- Create: `astro.config.ts`, `tsconfig.json` (extiende `astro/tsconfigs/strict`), `uno.config.ts` (reescrito), `netlify.toml`, `src/data/site.ts`, `src/data/services.ts`, `src/data/clients.ts`, `src/layouts/BaseLayout.astro`, `src/components/{Header,Footer,WhatsAppFloat,Logo}.astro`, `src/pages/index.astro` (placeholder mínimo), `tests/site.test.ts`, `tests/dist.test.ts`
- Modify: `package.json` scripts: `dev: astro dev`, `build: astro build`, `preview: astro preview`, `brand`, `test: vitest run` (+ `vitest.config.ts` mínimo con `include: ["tests/**/*.test.ts"]`; los tests de `dist/` fallan con mensaje claro "ejecuta pnpm build primero" si falta `dist/`)

**Interfaces:**
- Produces:
  - `src/data/site.ts`: `export const SITE = { name: 'Asesorías Integrales', legalName: 'Asesorías Integrales Juan Carlos Rodríguez Iglesias Ltda.', url: 'https://aijcriltda.netlify.app', phoneE164: '+573162488507', phoneDisplay: '316 248 8507', email: 'juancrodriguez6801@gmail.com', linkedin: '<url>' } as const`; `export function whatsappUrl(service?: string): string`; `export const telUrl: string`; `export const mailUrl: string`.
  - `src/data/services.ts`: `export interface Service { slug: string; name: string; summary: string; image?: ImageMetadata }`; `export const SERVICES: Service[]` (6, slugs del spec, en ese orden). El cuerpo de cada servicio vive en `src/content/servicios/<slug>.md` (Task 4) — o inline si se prefiere; decidir en Task 4.
  - `src/data/clients.ts`: `export const CLIENTS: string[]` (lista de `ourExperience.vue`, corregida).
  - `BaseLayout.astro` props: `{ title: string; description: string; service?: string }` → `<title>{title} · Asesorías Integrales</title>`, meta description, canonical, OG (`/og-image.png`), favicons, Header, `<main><slot/></main>`, Footer, `<WhatsAppFloat service={service}/>`.
- [ ] Test `tests/site.test.ts`: `whatsappUrl()` === `'https://wa.me/573162488507?text=Hola%2C%20vengo%20de%20la%20p%C3%A1gina%20web%20y%20quiero%20informaci%C3%B3n'`; `whatsappUrl('Formación y Capacitación')` termina en `sobre%20Formaci%C3%B3n%20y%20Capacitaci%C3%B3n`; `telUrl === 'tel:+573162488507'`; `SERVICES.length === 6` y slugs exactos del spec; `CLIENTS.length >= 40`; ningún texto de `SERVICES`/`CLIENTS` contiene `OSHAS` ni `Emergías`.
- [ ] Test `tests/dist.test.ts` (lee `dist/`): `dist/index.html` existe, contiene `<html lang="es"`, un `href` igual a `whatsappUrl()`, `href="tel:+573162488507"`, `rel="canonical" href="https://aijcriltda.netlify.app/"`, y **no** contiene `github.com` ni `FOLLOW US`.
- [ ] Run `pnpm test` → FAIL.
- [ ] Implementar; `netlify.toml`: `[build] command = "pnpm build"`, `publish = "dist"`.
- [ ] `pnpm build && pnpm test` → PASS; `pnpm audit` → 0 (quitar overrides obsoletos y ledger cuáles).
- [ ] Commit `feat: migrar a Astro con layout base y datos de contacto`.

### Task 4: Diseño visual (dirección A) con UnoCSS a fondo

**Files:** Modify `uno.config.ts`, `astro.config.ts` (plugin Vite de emisión de fuentes), `src/components/*.astro`, `src/layouts/BaseLayout.astro`; deps `@iconify-json/ph`, `@unocss/preset-web-fonts` (si no viene en `unocss`).

`uno.config.ts` usa (consultar la skill `unocss` y sus `references/`):
- **`presetWind4`** con `preflights.reset: true` — reemplaza `@unocss/reset` (quitar la dependencia).
- **Tema**: `colors.brand` (50–900, base verde oscuro ≈ `#166534`), `colors.globe` (azul del logo), `colors.leaf` (verde claro del logo); `font.serif` / `font.sans`.
- **`presetWebFonts`** con `provider: 'none'` + `createLocalFontProcessor` (fuentes autoalojadas: serif "Source Serif 4" para titulares, sans "Inter" para cuerpo) y el patrón `onDownload` + plugin `unocss:font-emit` en `vite.plugins` de Astro para que lleguen a `dist/` en el primer build de Netlify.
- **`presetIcons`** con `@iconify-json/ph` (Phosphor): `i-ph-whatsapp-logo`, `i-ph-phone`, `i-ph-envelope-simple`, `i-ph-linkedin-logo`, `i-ph-list`, `i-ph-x`, `i-ph-check-circle`, y una colección propia **`brand`** con `FileSystemIconLoader('./brand')` para usar el logo como `i-brand-logo` (modo `bg`, conserva colores) — `Logo.astro` queda como wrapper fino.
- **Shortcuts**: `btn`, `btn-primary` (WhatsApp), `btn-outline` (teléfono), `card`, `section`, `container-page`, `heading-1..3`.
- **Transformers**: `transformerVariantGroup` (`hover:(bg-brand-800 shadow-md)`) y `transformerDirectives` (`@apply` solo en el CSS global mínimo, p. ej. tipografía de contenido markdown).

- [ ] Configurar lo anterior; tema derivado de los hex del logo aprobado (Task 1/`brand/README.md`).
- [ ] Header: logo + "Asesorías Integrales", nav (Servicios, Nosotros, Clientes, Contacto), botón "Llamar" (`telUrl`) siempre visible; menú móvil con `<details>` sin JS.
- [ ] WhatsAppFloat: botón fijo abajo-derecha, `aria-label="Escribir por WhatsApp"`, `target="_blank" rel="noopener"`.
- [ ] Footer: `legalName`, teléfono, WhatsApp, correo, nav, LinkedIn.
- [ ] Ampliar `tests/dist.test.ts`: `dist/` contiene ≥ 2 archivos `.woff2` y el CSS generado los referencia con ruta local (no `fonts.googleapis.com` / `fonts.gstatic.com` en ningún archivo de `dist/`); el CSS contiene la regla de `i-ph-whatsapp-logo`; `package.json` ya no tiene `@unocss/reset`.
- [ ] `pnpm build && pnpm test` → PASS; captura móvil 390 px y escritorio 1366 px del placeholder para revisar. Commit `feat: estilos corporativos (dirección A)`.

### Task 5: Páginas

**Files:** Create `src/pages/index.astro` (real), `src/pages/servicios/index.astro`, `src/pages/servicios/[slug].astro`, `src/pages/nosotros.astro`, `src/pages/clientes.astro`, `src/pages/contacto.astro`, `src/pages/404.astro`; contenido de servicios (md en `src/content/servicios/` con content collection, o campo `body` en `services.ts`); mover `public/img*.{webp,jpg}` a `src/assets/` y usar `<Image>`; borrar `public/check.png` si deja de usarse.

- [ ] Ampliar `tests/dist.test.ts`: existen `dist/{servicios,nosotros,clientes,contacto}/index.html`, las 6 `dist/servicios/<slug>/index.html` y `dist/404.html`; cada página de servicio contiene `href` igual a `whatsappUrl(service.name)` (con `&amp;`/escapes HTML resueltos al comparar) y un `<h1>` con `service.name`; `clientes` contiene cada nombre de `CLIENTS`; ningún HTML contiene `OSHAS`, `Emergías`, `Mision` sin tilde, ni `\w(al|a)3162` (palabra pegada al número, Review Focus 4); `404.html` contiene `wa.me/573162488507`; toda `<img>` tiene `alt` no vacío.
- [ ] Run → FAIL. Implementar con los textos actuales (spec § Contenido; estructura según tabla del spec: inicio con hero A, 6 tarjetas, sistemas de gestión, franja de clientes, CTA final; contacto con 3 tarjetas grandes, sin textarea).
- [ ] `pnpm build && pnpm test` → PASS. Commit `feat: páginas de servicios, nosotros, clientes y contacto`.

### Task 6: SEO, redirecciones y robots

**Files:** Modify `astro.config.ts` (sitemap), `netlify.toml` (redirects), `public/robots.txt`; Create `src/components/JsonLd.astro` (en BaseLayout).

- [ ] Ampliar tests: `dist/sitemap-index.xml` existe y algún sitemap lista `https://aijcriltda.netlify.app/contacto/` y las 6 de servicios, y **no** lista `/404`; `dist/robots.txt` no contiene `Disallow: /contact` y contiene `Sitemap: https://aijcriltda.netlify.app/sitemap-index.xml`; `dist/index.html` contiene `application/ld+json` con `"telephone":"+573162488507"` y `"@type":"ProfessionalService"`; `netlify.toml` contiene redirects 301 de `/about`, `/about/`, `/services`, `/services/`, `/ourExperience`, `/ourExperience/`, `/ourexperience`, `/ourexperience/`, `/contact`, `/contact/` a `/nosotros/`, `/servicios/`, `/clientes/`, `/contacto/` respectivamente.
- [ ] Run → FAIL. Implementar. `pnpm build && pnpm test` → PASS.
- [ ] Commit `feat: sitemap, datos estructurados y redirecciones`.

### Task 7: Verificación final y limpieza

**Files:** Modify `README.md` (Astro, `pnpm dev/build/test/brand`, Netlify, quitar badge al repo viejo de meitrix8208); `.gitignore` (añadir `dist/`, `.astro/`, `.superpowers/`; quitar entradas de Nuxt).

- [ ] Servir `dist/` (`pnpm preview`) y revisar con playwright-cli en Edge a 390×844 y 1366×900: todas las rutas, Llamar y WhatsApp visibles sin scroll (Review Focus 3), menú móvil abre/cierra, 0 errores de consola, sin imágenes rotas.
- [ ] Push + PR; en el deploy preview de Netlify: curl de cada URL vieja → `301` a la nueva (Review Focus 2); `/servicios/no-existe/` → 404 en español.
- [ ] Commit `docs: README para Astro`.
