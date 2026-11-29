# Kit de marca — Asesorías Integrales

Logo redibujado en vector (2026-11) a partir del único original disponible
(`source/original-140.png`, 140×136 px). Aprobado por el mantenedor.

## Archivos

| Archivo | Uso |
|---|---|
| `logo.svg` | **Maestro.** Fondo transparente. Usar siempre este. |
| `logo-mark.svg` | Variante simplificada para tamaños ≤ 16 px (favicon). |
| `png/logo-{512,256,128,64}.png` | Exportaciones raster del maestro. |
| `source/` | Original, trazado automático de openvector (guía de forma) y borrador. Solo referencia. |

Generados en `public/`: `favicon.ico` (16 desde `logo-mark`, 32 y 48 desde el maestro), `favicon.svg`,
`apple-touch-icon.png` (180, fondo blanco), `icon-192.png`, `icon-512.png`, `og-image.png` (1200×630).

## Regenerar

```bash
pnpm brand   # node scripts/brand.ts
```

Edita solo `logo.svg` / `logo-mark.svg`; todo lo demás sale del script.

## Colores

| Nombre | Hex | Dónde |
|---|---|---|
| Verde marca oscuro | `#14532d` | titulares, pie |
| Verde marca | `#166534` | botones, acentos |
| Verde integral | `#139313` | ∫ (tono medio) |
| Verde hoja | `#a8dc3c` | continentes |
| Azul globo | `#2463e6` | océano (tono medio) |
| Azul profundo | `#0e1f8f` | océano (sombra) |
| Azul flecha | `#1934d8` | flecha izquierda |
| Verde flecha | `#0f6417` | flecha derecha |

## Tipografías (sitio web)

- Titulares: **Source Serif 4** (serif).
- Texto: **Inter** (sans-serif).

Ambas autoalojadas en el sitio (UnoCSS `presetWebFonts` con procesador local).
