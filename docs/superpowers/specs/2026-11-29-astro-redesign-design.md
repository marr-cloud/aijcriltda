# Migración a Astro + rediseño — diseño

Fecha: 2026-11-29 · Etapa 2 de la mejora del sitio (etapa 1, seguridad, ya integrada en PR #4).

## Intención y porqué

El sitio es de **Asesorías Integrales Juan Carlos Rodríguez Iglesias Ltda.**, una empresa activa que asesora
a otras empresas en Seguridad y Salud en el Trabajo (SG-SST, seguridad e higiene industrial, capacitación,
medicina preventiva, medio ambiente/auditorías) y **busca clientes nuevos**. El visitante típico es alguien de
una empresa con una necesidad concreta; el sitio debe llevarlo a **escribir por WhatsApp o llamar**, que es
como la empresa cierra clientes hoy. El correo se muestra como tercera vía.

El sitio actual (Nuxt 4) lo hizo el mantenedor cuando empezaba a estudiar: no muestra WhatsApp ni teléfono,
esconde los servicios tras botones-pestaña (en móvil, 7 botones antes de cualquier contenido), tiene un pie de
página de plantilla y un logo provisional de 140 px porque se perdieron los archivos de marca. Es contenido
100 % estático: Nuxt aporta dependencias y alertas de seguridad sin beneficio.

Un solo mantenedor (backend/devops, lee el código). No hace falta CMS.

## Objetivos

- Sitio estático en **Astro** (última estable, 7.x) desplegado en **Netlify** como hoy.
- Llamadas a la acción **WhatsApp y llamada** visibles en todas las páginas.
- **Una página por servicio** (indexable), en vez de pestañas con JS.
- Rediseño con la **dirección visual A, "corporativo sobrio"** (ver abajo).
- **Logo rescatado en vector**, limpio pero reconocible, y un **kit de marca** guardado en el repo.
- Casi cero JavaScript en el cliente; dependencias mínimas.

## No objetivos

- CMS o edición por no programadores.
- Formulario con backend (Netlify Forms, etc.): el contacto es WhatsApp/teléfono/correo.
- Modo oscuro (se elimina).
- Blog, multi-idioma, analítica.
- Cambiar de dominio o de hosting.

## Anti-objetivos (fracaso aunque "funcione")

- Que el logo nuevo se note como **otro logo**: debe pasar desapercibido para la familia y clientes.
- Inventar datos: años de experiencia, cifras, certificaciones o testimonios que no estén en el contenido actual.
- Romper enlaces existentes (`/about`, `/services`, `/ourExperience`, `/contact`) sin redirección.
- Que en móvil haya que hacer scroll para encontrar cómo contactar.

## Restricciones

- Node 26 + pnpm 12.23.0 (`.node-version`, `packageManager`) — ya en `main`; Netlify verificado con esa combinación.
- Netlify construye con el build command del sitio; hoy `pnpm generate` → pasará a `pnpm build` con salida `dist/`.
  Se fija en un `netlify.toml` en el repo (command + publish) para no depender de la UI.
- Estilos con **UnoCSS** (el mantenedor ya lo conoce), `presetWind3` o `presetWind4`.
- Idioma `es`, contenido en español de Colombia.
- **URL canónica: `https://aijcriltda.netlify.app`** (no hay dominio propio: Netlify redirige a ese host).
  Se usa para `site` de Astro, sitemap, canonical, Open Graph, JSON-LD y `robots.txt`.
- Dependencias de versión exacta (estilo actual del repo).

## Enfoques considerados

1. **Migrar a Astro y rediseñar en un paso** — **elegido**. Hay que reescribir todo el HTML para migrar; es
   el momento natural de rediseñar. Se hace una sola vez y deja el sitio sin la carga de Nuxt.
2. Rediseñar quedándose en Nuxt — descartado: Nuxt sobra para un sitio estático y seguiría generando alertas.
3. Migrar con el mismo aspecto y rediseñar después — descartado: reescribir dos veces un HTML que no gusta.

## Decisiones del mantenedor

- Enfoque 1 (arriba).
- **Dirección visual A — corporativo sobrio**: fondo blanco/gris muy claro, **verde oscuro** como color
  principal (botones, acentos), titulares con **serifa**, cuerpo sans-serif, tarjetas con borde fino. Inspirado en
  el mockup `direccion-visual.html` opción A: header con logo + nav + botón "Llamar"; hero con etiqueta
  "SEGURIDAD Y SALUD EN EL TRABAJO", titular, subtítulo, botones WhatsApp (sólido) y teléfono (contorno), foto a
  la derecha; debajo, tarjetas de servicios.
- **Logo**: el logo no se cambia (no lo decide el mantenedor). Se hace un **redibujo limpio** (formas planas
  o con degradados suaves, nítido) usando **el trazado de openvector como guía de forma** y el estilo limpio del
  borrador como guía visual. No tiene que ser exacto, pero sí parecerse lo suficiente para pasar desapercibido.
  Elementos obligatorios: globo azul con continentes verdes (América a la izquierda, Europa/África a la
  derecha), integral **∫ verde** caligráfica cruzando el globo de arriba-derecha a abajo-izquierda, **flecha azul**
  a la izquierda girando hacia arriba-derecha, **flecha verde** a la derecha girando hacia abajo-izquierda.
  Fuentes guardadas en `brand/source/`: `original-140.png` (único original), `openvector-trace.svg`
  (trazado automático, guía de forma — es SVG editable, se puede usar de fondo o simplificar sus trazos) y
  `redraw-draft.svg` (borrador limpio, guía de estilo; sus puntas de flecha y la ∫ aún no son fieles).
- **Contacto**:
  - WhatsApp (cuenta de empresa): **+57 316 248 8507** → `https://wa.me/573162488507?text=...`
  - Teléfono: el mismo número → `tel:+573162488507`
  - Correo: `juancrodriguez6801@gmail.com` (el que ya se muestra).
- Aprobó todas las propuestas de estructura (sección siguiente).
- **Aprobación del logo: el mantenedor**, no la familia. El logo va primero en el plan y tiene un **punto de
  parada**: se le muestra lado a lado con el original (grande y a 32 px) y solo tras su aprobación se generan
  los derivados del kit. El sitio avanza en paralelo consumiendo el logo desde un único archivo
  (`src/assets/logo.svg` o equivalente), de modo que cambiarlo es reemplazar ese archivo.

## Estructura del sitio

| Ruta nueva | Contenido | Viene de |
|---|---|---|
| `/` | Hero + CTA, resumen de servicios (6 tarjetas), sistemas de gestión (ISO 9001/14001, SG-SST, BASC), franja de clientes, CTA final | `pages/index.vue` |
| `/servicios/` | Intro "A qué nos dedicamos" + 6 tarjetas | `ourServices/homeComp.vue` |
| `/servicios/<slug>/` ×6 | Una página por servicio, con CTA WhatsApp que menciona el servicio | `ourServices/*.vue` |
| `/nosotros/` | Quiénes somos + misión + visión (en la misma página, sin pestañas) | `MYV/*.vue`, `pages/about.vue` |
| `/clientes/` | Texto de experiencia + lista de empresas | `pages/ourExperience.vue` |
| `/contacto/` | WhatsApp, teléfono y correo como tarjetas grandes; sin textarea | `pages/contact.vue` |

Slugs de servicios: `formacion-y-capacitacion`, `seguridad-industrial`, `higiene-industrial`,
`medicina-preventiva-y-del-trabajo`, `prestacion-de-servicios-asistenciales`, `medio-ambiente-y-auditorias`.

**Redirecciones 301** (en `netlify.toml` o `public/_redirects`): `/about` → `/nosotros/`,
`/services` → `/servicios/`, `/ourExperience` y `/ourexperience` → `/clientes/`, `/contact` → `/contacto/`
(con y sin barra final). Netlify ya normaliza mayúsculas a minúsculas.

### Elementos comunes

- **Header**: logo + "Asesorías Integrales" (nombre corto; el completo va en el pie y en `<title>`/SEO), nav
  (Servicios, Nosotros, Clientes, Contacto), botón "Llamar". En móvil: menú desplegable sin framework
  (`<details>` o ~10 líneas de JS) y el botón de llamar sigue visible.
- **Botón flotante de WhatsApp** en todas las páginas (abajo a la derecha), con mensaje precargado
  "Hola, vengo de la página web y quiero información" (+ " sobre <servicio>" en páginas de servicio).
- **Pie**: nombre legal completo, los tres medios de contacto, enlaces de navegación. **Sin** GitHub ni
  etiquetas en inglés. Las redes actuales del pie son cuentas personales de Juan Carlos (Facebook, Instagram,
  Twitter, LinkedIn): se conserva solo **LinkedIn** (profesional); ver "llamadas mías".
- **SEO**: `<title>` y descripción por página, Open Graph con imagen del kit de marca, `lang="es"`,
  `sitemap` (integración oficial de Astro), `robots.txt` apuntando al sitemap **sin** el actual
  `Disallow: /contact` (contacto es la página clave de conversión; va en el sitemap), datos estructurados
  `LocalBusiness`/`ProfessionalService` con nombre, teléfono, correo, URL.

## Contenido

- Se **conservan los textos actuales** de cada página/componente.
- Solo correcciones: tildes ("Misión y Visión", "Formación", "Prestación", "Auditorías"), erratas
  ("Emergías Peligrosas" → "Energías Peligrosas", "OSHAS" → "OHSAS"), comillas y mayúsculas incoherentes.
- Nada inventado. Los textos de relleno de los mockups ("más de 20 años") **no** se usan.
- Imágenes: se reutilizan `public/img1.webp`, `img2.jpg`, `img3.jpg`, optimizadas con `astro:assets`.

## Kit de marca (`brand/` en la raíz del repo)

- `logo.svg` — maestro, fondo transparente.
- `logo-dark.svg` — variante para fondo oscuro si el maestro no contrasta.
- `logo-mark-32.svg` o simplificado para favicon si el maestro no se lee a 32 px.
- PNG exportados: 512, 256, 128, 64 px.
- `favicon.ico` (16/32/48), `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`.
- `og-image.png` 1200×630 (logo + nombre + tagline sobre fondo de la marca).
- `README.md` corto: colores (hex), tipografías, de dónde sale cada archivo y cómo regenerarlos.
- Los archivos web necesarios se copian a `public/`.
- Los PNG/ICO se generan desde el SVG con un script reproducible (sharp ya conocido), no a mano.

## Llamadas mías (el mantenedor puede corregirlas)

- **Carrusel de logos de clientes → lista en texto.** Hoy los logos se cargan desde sitios de terceros
  (pimsa.co, logowik.com, etc.) y uno está incrustado en base64: frágil y sin control. La lista de ~45 empresas
  en texto ya existe y se mantiene, en dos o tres columnas.
- **Redes del pie: solo LinkedIn.** Facebook, Instagram y Twitter son cuentas personales.
- **Modo oscuro eliminado.**
- **`netlify.toml` en el repo** con build command, publish dir y redirecciones.

## Lo que queda al implementador

- Estructura interna del proyecto Astro (layouts, componentes, `src/content` o datos en TS para servicios y
  clientes) — preferir datos en un archivo para que las 6 páginas de servicio salgan de una plantilla.
- Tipografías concretas (serif para titulares + sans para cuerpo), alojadas localmente (sin Google Fonts CDN).
- Tonos exactos de verde/azul, derivados del logo.
- Tamaños, espaciados y detalles visuales dentro de la dirección A.
- Cómo verificar (build, comprobación de enlaces/redirecciones, revisión en navegador móvil y escritorio).
