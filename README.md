<!-- markdownlint-disable MD041 -->

<p align="center"><img src="brand/png/logo-128.png" alt="Asesorías Integrales" width="100" height="100"></p>

# Asesorías Integrales Juan Carlos Rodríguez Iglesias Ltda.

Sitio web de la firma de asesoría en Seguridad y Salud en el Trabajo.
En producción: <https://aijcriltda.netlify.app>

## Stack

- [Astro](https://astro.build) (sitio estático) + [UnoCSS](https://unocss.dev) (presetWind4, fuentes autoalojadas, iconos Phosphor)
- [Vitest](https://vitest.dev) para tests de datos y del HTML generado
- Node 26 + pnpm 12 (ver `.node-version` y `packageManager`)
- Despliegue en Netlify (`netlify.toml`: build, publish y redirecciones del sitio anterior)

## Desarrollo

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # genera dist/
pnpm preview    # sirve dist/
pnpm test       # requiere haber ejecutado pnpm build
```

## Contenido

- Datos de contacto: `src/data/site.ts` (número de WhatsApp, teléfono, correo, LinkedIn)
- Servicios: `src/data/services.ts` (una página por servicio en `/servicios/<slug>/`)
- Clientes: `src/data/clients.ts`

## Marca

El logo y sus derivados viven en [`brand/`](brand/README.md). Para regenerar favicons, iconos e imagen para redes:

```bash
pnpm brand
```
