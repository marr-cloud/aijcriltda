import { FileSystemIconLoader } from "@iconify/utils/lib/loader/node-loaders";
import { createLocalFontProcessor } from "@unocss/preset-web-fonts/local";
import {
  defineConfig,
  presetIcons,
  presetWebFonts,
  presetWind4,
  transformerDirectives,
  transformerVariantGroup,
} from "unocss";

export default defineConfig({
  presets: [
    presetWind4({ preflights: { reset: true } }),
    // Fuentes autoalojadas: CSS en src/fonts-cache y woff2 en public/assets/fonts, ambos versionados:
    // el build funciona sin red y nunca depende de Google. Para actualizar: borrar ambos y construir.
    // El CSS apunta a /assets/fonts/…; el navegador nunca pide nada a Google.
    presetWebFonts({
      provider: "google",
      fonts: {
        serif: "Source Serif 4:400,600,700",
        sans: "Inter:400,500,600,700",
      },
      processors: createLocalFontProcessor({
        cacheDir: "src/fonts-cache",
        fontAssetsDir: "public/assets/fonts",
        fontServeBaseUrl: "/assets/fonts",
      }),
    }),
    presetIcons({
      scale: 1.2,
      extraProperties: { display: "inline-block", "vertical-align": "middle" },
      collections: {
        // brand/logo.svg → i-brand-logo, brand/logo-mark.svg → i-brand-logo-mark
        brand: FileSystemIconLoader("./brand"),
      },
    }),
  ],
  transformers: [transformerVariantGroup(), transformerDirectives()],
  theme: {
    colors: {
      // Verde de marca (escala basada en #166534 / #14532d del kit)
      brand: {
        50: "#f0fdf4",
        100: "#dcfce7",
        200: "#bbf7d0",
        300: "#86efac",
        400: "#4ade80",
        500: "#22c55e",
        600: "#16a34a",
        700: "#15803d",
        800: "#166534",
        900: "#14532d",
        950: "#052e16",
      },
      globe: { light: "#5fb4ff", DEFAULT: "#2463e6", dark: "#0e1f8f" },
      leaf: { DEFAULT: "#a8dc3c" },
      // button: verde WhatsApp oscurecido para que el icono blanco tenga contraste ≥ 3:1
      whatsapp: { DEFAULT: "#25d366", button: "#128c4b", hover: "#0e6e3b" },
    },
  },
  shortcuts: {
    "container-page": "mx-auto w-full max-w-6xl px-5 md:px-8",
    section: "py-14 md:py-20",
    eyebrow: "text-xs font-bold uppercase tracking-widest text-brand-700",
    "heading-1": "font-serif text-3xl font-bold leading-tight text-slate-900 md:text-5xl",
    "heading-2": "font-serif text-2xl font-bold leading-snug text-slate-900 md:text-3xl",
    "heading-3": "font-serif text-xl font-semibold text-slate-900",
    btn: "inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 font-semibold transition-colors",
    "btn-primary": "btn bg-brand-800 text-white hover:(bg-brand-900 shadow-md)",
    "btn-outline": "btn border border-brand-800 text-brand-800 hover:bg-brand-50",
    card: "rounded-lg border border-slate-200 bg-white p-6 shadow-sm",
  },
});
