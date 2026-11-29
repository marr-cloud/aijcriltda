// Genera el kit de marca a partir de brand/logo.svg.
// Uso: pnpm brand
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const LOGO = "brand/logo.svg";
const svg = readFileSync(LOGO);
// A 16 px el logo completo se vuelve manchas: se usa la variante simplificada.
const mark = readFileSync("brand/logo-mark.svg");

function png(size: number, source: Buffer = svg): Promise<Buffer> {
  return sharp(source, { density: 1200 })
    .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
}

// ICO con PNGs embebidos: ICONDIR (6 bytes) + ICONDIRENTRY (16 bytes c/u) + datos.
function ico(images: { size: number; data: Buffer }[]): Buffer {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(0, 0); // reservado
  header.writeUInt16LE(1, 2); // tipo: icono
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const e = 6 + i * 16;
    header[e] = size === 256 ? 0 : size;
    header[e + 1] = size === 256 ? 0 : size;
    header[e + 2] = 0; // paleta
    header[e + 3] = 0;
    header.writeUInt16LE(1, e + 4); // planos
    header.writeUInt16LE(32, e + 6); // bits por píxel
    header.writeUInt32LE(data.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map((i) => i.data)]);
}

async function ogImage(): Promise<Buffer> {
  const logo = await png(400);
  const text = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#f8fafc"/>
    <rect y="610" width="1200" height="20" fill="#166534"/>
    <text x="540" y="280" font-family="Georgia, 'Times New Roman', serif" font-size="58" font-weight="700" fill="#14532d">Asesorías Integrales</text>
    <text x="540" y="350" font-family="Arial, Helvetica, sans-serif" font-size="34" fill="#166534">Seguridad y Salud en el Trabajo</text>
    <text x="540" y="420" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#475569">WhatsApp y teléfono: 316 248 8507</text>
  </svg>`);
  return sharp(text).composite([{ input: logo, left: 110, top: 115 }]).png().toBuffer();
}

mkdirSync("brand/png", { recursive: true });
for (const size of [512, 256, 128, 64]) {
  writeFileSync(`brand/png/logo-${size}.png`, await png(size));
}
writeFileSync("public/icon-512.png", await png(512));
writeFileSync("public/icon-192.png", await png(192));
writeFileSync(
  "public/apple-touch-icon.png",
  await sharp(await png(150))
    .extend({ top: 15, bottom: 15, left: 15, right: 15, background: "#ffffff" })
    .flatten({ background: "#ffffff" })
    .png()
    .toBuffer(),
);
writeFileSync(
  "public/favicon.ico",
  ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(size, size === 16 ? mark : svg) })))),
);
copyFileSync(LOGO, "public/favicon.svg");
writeFileSync("public/og-image.png", await ogImage());
console.log("Kit de marca generado.");
