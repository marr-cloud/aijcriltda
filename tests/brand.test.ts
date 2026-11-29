import { readFileSync } from "node:fs";
import sharp from "sharp";
import { describe, expect, it } from "vitest";

const sizes: Record<string, [number, number]> = {
  "brand/png/logo-512.png": [512, 512],
  "brand/png/logo-256.png": [256, 256],
  "brand/png/logo-128.png": [128, 128],
  "brand/png/logo-64.png": [64, 64],
  "public/apple-touch-icon.png": [180, 180],
  "public/icon-192.png": [192, 192],
  "public/icon-512.png": [512, 512],
  "public/og-image.png": [1200, 630],
};

describe("kit de marca", () => {
  for (const [file, [w, h]] of Object.entries(sizes)) {
    it(`${file} mide ${w}×${h}`, async () => {
      const meta = await sharp(file).metadata();
      expect([meta.width, meta.height]).toEqual([w, h]);
    });
  }

  it("favicon.svg es el logo", () => {
    expect(readFileSync("public/favicon.svg", "utf8")).toContain("<svg");
  });

  it("favicon.ico contiene 16, 32 y 48 px", () => {
    const ico = readFileSync("public/favicon.ico");
    expect([...ico.subarray(0, 4)]).toEqual([0, 0, 1, 0]);
    expect(ico.readUInt16LE(4)).toBe(3);
    const dims = [0, 1, 2].map((i) => ico[6 + i * 16]);
    expect(dims).toEqual([16, 32, 48]);
  });
});
