// Convierte todos los .docx (alumnos y claves docentes) a PDF usando LibreOffice.
//   npm run pdf
// Si no tenés LibreOffice: abrí cada Word y usá Archivo → Exportar → PDF, guardándolo
// con el mismo nombre en la misma carpeta (public/descargas).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CANDIDATOS = [
  process.env.SOFFICE,
  "soffice",
  "C:\\Program Files\\LibreOffice\\program\\soffice.exe",
  "C:\\Program Files (x86)\\LibreOffice\\program\\soffice.exe",
  "/Applications/LibreOffice.app/Contents/MacOS/soffice",
].filter(Boolean);

const soffice = CANDIDATOS.find((c) => {
  try { execFileSync(c, ["--version"], { stdio: "ignore" }); return true; } catch { return false; }
});
if (!soffice) {
  console.error("No encontré LibreOffice. Instalalo (libreoffice.org) o exportá los Word a PDF desde Word.");
  process.exit(1);
}

for (const carpeta of ["public/descargas", "docentes"]) {
  const dir = path.join(RAIZ, carpeta);
  const docs = fs.readdirSync(dir).filter((f) => f.endsWith(".docx")).map((f) => path.join(dir, f));
  if (!docs.length) continue;
  execFileSync(soffice, ["--headless", "--convert-to", "pdf", "--outdir", dir, ...docs], { stdio: "inherit" });
}
console.log("Listo: PDFs generados.");
