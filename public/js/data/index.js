// Punto único de entrada a los contenidos. La app y el generador de Word usan este archivo.
import t1 from "./t1.js";
import t2 from "./t2.js";
import t3 from "./t3.js";
import final from "./final.js";

export const ESCUELA = {
  nombre: 'Escuela Secundaria N.º 7 "Carlos Lorenzo Vergara"',
  ciudad: "Diamante, Entre Ríos",
  materia: "Inglés",
  curso: "1.er año",
  ciclo: "2026",
  bibliografia: "Champions Starter — Bowen, P. y Delaney, D. — Oxford University Press. Unidades \"Welcome\" y 1.",
};

export const TRIMESTRES = [t1, t2, t3];
export const FINAL = final;

// Archivos descargables (se generan con: npm run docs)
export const DESCARGAS = {
  t1: [
    { titulo: "Cuadernillo 1er Trimestre (teoría + práctica)", archivo: "cuadernillo-1er-trimestre" },
    { titulo: "Examen 1er Trimestre", archivo: "examen-1er-trimestre" },
  ],
  t2: [
    { titulo: "Cuadernillo 2do Trimestre (teoría + práctica)", archivo: "cuadernillo-2do-trimestre" },
    { titulo: "Examen 2do Trimestre", archivo: "examen-2do-trimestre" },
  ],
  t3: [
    { titulo: "Cuadernillo 3er Trimestre (teoría + práctica)", archivo: "cuadernillo-3er-trimestre" },
    { titulo: "Examen 3er Trimestre", archivo: "examen-3er-trimestre" },
  ],
  final: [
    { titulo: "Examen Final", archivo: "examen-final" },
  ],
};
