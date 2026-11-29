import { existsSync, readFileSync } from "node:fs";

/** Lee un archivo de dist/; falla con un mensaje claro si no se ha construido. */
export function dist(path: string): string {
  if (!existsSync("dist")) throw new Error("No existe dist/: ejecuta pnpm build primero");
  return readFileSync(`dist/${path}`, "utf8");
}
