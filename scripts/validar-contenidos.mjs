// Revisa que los ejercicios estén bien armados (espacios ___ vs respuestas, índices, ids repetidos).
// Uso: npm run check
import { TRIMESTRES, FINAL } from "../public/js/data/index.js";

const errores = [];
const ids = new Set();
const todos = [
  ...TRIMESTRES.flatMap((t) => [...t.practica, ...t.examen.ejercicios]),
  ...FINAL.ejercicios,
];
for (const ej of todos) {
  if (ids.has(ej.id)) errores.push(`id repetido: ${ej.id}`);
  ids.add(ej.id);
  if (ej.tipo === "completar") {
    ej.items.forEach((it, i) => {
      const n = it.texto.split("___").length - 1;
      if (n !== it.resp.length) errores.push(`${ej.id} item ${i + 1}: ${n} espacios y ${it.resp.length} respuestas`);
    });
  } else if (ej.tipo === "elegir") {
    ej.items.forEach((it, i) => {
      if (!(it.resp >= 0 && it.resp < it.opciones.length)) errores.push(`${ej.id} item ${i + 1}: resp fuera de rango`);
    });
  } else if (ej.tipo === "ordenar") {
    ej.items.forEach((it, i) => {
      const a = it.texto.replace(/\s*\/\s*/g, " ").replace(/[?.!]/g, "").toLowerCase().split(/\s+/).filter(Boolean).sort().join(" ");
      const b = it.resp.replace(/[?.!]/g, "").toLowerCase().split(/\s+/).filter(Boolean).sort().join(" ");
      if (a !== b) errores.push(`${ej.id} item ${i + 1}: las palabras no coinciden con la respuesta`);
    });
  } else if (!["unir", "vf"].includes(ej.tipo)) errores.push(`${ej.id}: tipo desconocido ${ej.tipo}`);
}
const total = todos.reduce((s, e) => s + (e.items?.length || e.pares?.length || 0), 0);
if (errores.length) { console.error(errores.join("\n")); process.exit(1); }
console.log(`OK: ${todos.length} ejercicios, ${total} consignas en total.`);
