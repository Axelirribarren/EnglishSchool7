// Genera los Word (.docx) para imprimir, a partir de los MISMOS datos que usa la app.
//   npm install        (una sola vez)
//   npm run docs       -> public/descargas/*.docx  (alumnos)  y  docentes/*.docx (claves)
//   npm run pdf        -> convierte todos los .docx a PDF (necesita LibreOffice; si no, exportá desde Word)
//
// Para cambiar el logo: reemplazá public/img/logo.png y volvé a correr "npm run docs".
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, ImageRun, Header, Footer,
  AlignmentType, WidthType, BorderStyle, ShadingType, PageNumber, LevelFormat, PageBreak,
  VerticalAlign, TabStopType,
} from "docx";
import { TRIMESTRES, FINAL, ESCUELA } from "../public/js/data/index.js";
import { mezclar, formatoRespuesta } from "../public/js/util.js";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SALIDA_ALUMNOS = path.join(RAIZ, "public", "descargas");
const SALIDA_DOCENTES = path.join(RAIZ, "docentes");
fs.mkdirSync(SALIDA_ALUMNOS, { recursive: true });
fs.mkdirSync(SALIDA_DOCENTES, { recursive: true });

const FUENTE = "Arial";
const T = 24;          // 12 pt (medio-puntos)
const A4 = { width: 11906, height: 16838 };
const MARGEN = 1077;   // 1,9 cm
const ANCHO = A4.width - MARGEN * 2; // ancho útil en DXA

/* ---------- Logo ---------- */
function leerLogo() {
  const archivo = path.join(RAIZ, "public", "img", "logo.png");
  if (!fs.existsSync(archivo)) return null;
  const buf = fs.readFileSync(archivo);
  // Tamaño real del PNG (bytes 16-23 del encabezado IHDR)
  const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
  const alto = 62; // px en el documento (~1,6 cm)
  return { buf, ancho: Math.round((w / h) * alto), alto };
}
const LOGO = leerLogo();

/* ---------- Texto con **negrita** ---------- */
function runs(texto, extra = {}) {
  const partes = String(texto).split(/(\*\*.+?\*\*)/g).filter(Boolean);
  return partes.map((p) => p.startsWith("**")
    ? new TextRun({ text: p.slice(2, -2), bold: true, font: FUENTE, ...extra })
    : new TextRun({ text: p, font: FUENTE, ...extra }));
}
const P = (texto, op = {}) => new Paragraph({ children: runs(texto, op.run), spacing: { after: 120, line: 300 }, ...op.par });
const vacio = (after = 0) => new Paragraph({ children: [], spacing: { after } });

const SIN_BORDE = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const SIN_BORDES = { top: SIN_BORDE, bottom: SIN_BORDE, left: SIN_BORDE, right: SIN_BORDE, insideHorizontal: SIN_BORDE, insideVertical: SIN_BORDE };
const BORDE = { style: BorderStyle.SINGLE, size: 4, color: "000000" };
const BORDES = { top: BORDE, bottom: BORDE, left: BORDE, right: BORDE, insideHorizontal: BORDE, insideVertical: BORDE };

/* ---------- Encabezado y pie ---------- */
function encabezado(tituloDoc) {
  const texto = [
    new Paragraph({ children: [new TextRun({ text: ESCUELA.nombre, bold: true, font: FUENTE, size: 20 })], spacing: { after: 0 } }),
    new Paragraph({ children: [new TextRun({ text: ESCUELA.ciudad, font: FUENTE, size: 18 })], spacing: { after: 0 } }),
    new Paragraph({
      children: [new TextRun({ text: `${ESCUELA.materia} · ${ESCUELA.curso} · Ciclo lectivo ${ESCUELA.ciclo}`, font: FUENTE, size: 18 })],
      spacing: { after: 0 },
    }),
  ];
  const anchoLogo = LOGO ? 1000 : 0;
  const tabla = new Table({
    width: { size: ANCHO, type: WidthType.DXA },
    columnWidths: LOGO ? [anchoLogo, ANCHO - anchoLogo - 2600, 2600] : [ANCHO - 2600, 2600],
    borders: SIN_BORDES,
    rows: [new TableRow({
      children: [
        ...(LOGO ? [new TableCell({
          width: { size: anchoLogo, type: WidthType.DXA }, borders: SIN_BORDES, verticalAlign: VerticalAlign.CENTER,
          children: [new Paragraph({ children: [new ImageRun({ type: "png", data: LOGO.buf, transformation: { width: LOGO.ancho, height: LOGO.alto } })] })],
        })] : []),
        new TableCell({ width: { size: ANCHO - anchoLogo - 2600, type: WidthType.DXA }, borders: SIN_BORDES, verticalAlign: VerticalAlign.CENTER, children: texto }),
        new TableCell({
          width: { size: 2600, type: WidthType.DXA }, borders: SIN_BORDES, verticalAlign: VerticalAlign.CENTER,
          children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: tituloDoc, font: FUENTE, size: 18, italics: true })] })],
        }),
      ],
    })],
  });
  return new Header({
    children: [tabla, new Paragraph({ children: [], spacing: { after: 120 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "000000", space: 4 } } })],
  });
}

function pie() {
  return new Footer({
    children: [new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({ text: "Página ", font: FUENTE, size: 18 }),
        new TextRun({ children: [PageNumber.CURRENT], font: FUENTE, size: 18 }),
        new TextRun({ text: " de ", font: FUENTE, size: 18 }),
        new TextRun({ children: [PageNumber.TOTAL_PAGES], font: FUENTE, size: 18 }),
      ],
    })],
  });
}

function datosAlumno(conNota) {
  const campos = conNota
    ? [["Nombre y apellido:", 3100], ["Curso:", 800], ["Fecha:", 1000], ["Nota:", 600]]
    : [["Nombre y apellido:", 4100], ["Curso:", 1100], ["Fecha:", 1300]];
  const children = [];
  campos.forEach(([etq, largo], i) => {
    if (i) children.push(new TextRun({ text: "   ", font: FUENTE }));
    children.push(new TextRun({ text: etq + " ", bold: true, font: FUENTE, size: 22 }));
    children.push(new TextRun({ text: "_".repeat(Math.round(largo / 140)), font: FUENTE, size: 22 }));
  });
  return new Paragraph({ children, spacing: { before: 60, after: 280 } });
}

/* ---------- Teoría ---------- */
function tablaTeoria(b) {
  const cols = (b.cabecera || b.filas[0]).length;
  const anchoCol = Math.floor(ANCHO / cols);
  const anchos = Array(cols).fill(anchoCol);
  anchos[cols - 1] = ANCHO - anchoCol * (cols - 1);
  const celda = (texto, i, cab) => new TableCell({
    width: { size: anchos[i], type: WidthType.DXA },
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    shading: cab ? { type: ShadingType.CLEAR, color: "auto", fill: "E6E6E6" } : undefined,
    children: [new Paragraph({ children: runs(texto, { size: 22, bold: cab || undefined }), spacing: { after: 0 } })],
  });
  const filas = [];
  if (b.cabecera) filas.push(new TableRow({ tableHeader: true, children: b.cabecera.map((c, i) => celda(c, i, true)) }));
  b.filas.forEach((f) => filas.push(new TableRow({ cantSplit: true, children: f.map((c, i) => celda(c, i, false)) })));
  return [new Table({ width: { size: ANCHO, type: WidthType.DXA }, columnWidths: anchos, borders: BORDES, rows: filas }), vacio(160)];
}

function bloqueDocx(b) {
  switch (b.tipo) {
    case "p": return [P(b.texto)];
    case "nota": return [new Paragraph({
      children: [new TextRun({ text: "Atención: ", bold: true, font: FUENTE }), ...runs(b.texto)],
      spacing: { before: 60, after: 160, line: 300 },
      indent: { left: 240 },
      border: { left: { style: BorderStyle.SINGLE, size: 18, color: "000000", space: 8 } },
    })];
    case "lista": return b.items.map((i) => new Paragraph({ numbering: { reference: "vinetas", level: 0 }, children: runs(i), spacing: { after: 60 } }));
    case "ejemplos": return [
      ...(b.titulo ? [P(`**${b.titulo}:**`, { par: { spacing: { before: 80, after: 60 } } })] : []),
      ...b.items.map((i) => new Paragraph({ numbering: { reference: "vinetas", level: 0 }, children: runs(i), spacing: { after: 60, line: 300 } })),
      vacio(100),
    ];
    case "tabla": return tablaTeoria(b);
    default: return [];
  }
}

function teoria(t) {
  const out = [];
  t.temas.forEach((tm, i) => {
    out.push(new Paragraph({ style: "Heading2", children: [new TextRun(`${i + 1}. ${tm.titulo}`)] }));
    tm.bloques.forEach((b) => out.push(...bloqueDocx(b)));
  });
  return out;
}

/* ---------- Ejercicios ---------- */
const letra = (i) => String.fromCharCode(97 + i) + ")";
const linea = (n) => "_".repeat(n);
// Todos los espacios del mismo largo, para no "regalar" la respuesta.
const largoHueco = () => 16;

function item(i, children, extra = {}) {
  return new Paragraph({
    children: [new TextRun({ text: letra(i), bold: true, font: FUENTE }), new TextRun({ text: "\t", font: FUENTE }), ...children],
    tabStops: [{ type: TabStopType.LEFT, position: 480 }],
    indent: { left: 480, hanging: 480 },
    spacing: { after: 140, line: 360 },
    ...extra,
  });
}

function recuadro(contenido) {
  return [new Table({
    width: { size: ANCHO, type: WidthType.DXA }, columnWidths: [ANCHO], borders: BORDES,
    rows: [new TableRow({ children: [new TableCell({ width: { size: ANCHO, type: WidthType.DXA }, margins: { top: 100, bottom: 100, left: 160, right: 160 }, children: contenido })] })],
  }), vacio(160)];
}

const respuestaRun = (txt) => new TextRun({ text: ` ${txt} `, bold: true, underline: {}, font: FUENTE });

function ejercicioDocx(ej, n, { clave, examen }) {
  const total = ej.items?.length ?? ej.pares.length;
  let consigna = ej.consigna;
  if (ej.tipo === "elegir") consigna = consigna.replace("Elegí", "Rodeá");
  if (ej.tipo === "vf") consigna = consigna.replace("Marcá", "Escribí") .replace("True (verdadero) o False (falso)", "T (True = verdadero) o F (False = falso)");
  if (ej.tipo === "unir" && !consigna.includes("flechas")) consigna = consigna.replace(/^Uní /, "Uní con flechas ");

  const out = [new Paragraph({
    keepNext: true,
    spacing: { before: 280, after: 140 },
    children: [
      new TextRun({ text: `Actividad ${n}. `, bold: true, font: FUENTE }),
      new TextRun({ text: consigna, bold: true, font: FUENTE }),
      ...(examen ? [new TextRun({ text: `  (${total} ${total === 1 ? "punto" : "puntos"})`, font: FUENTE, italics: true, size: 22 })] : []),
    ],
  })];

  if (ej.texto) out.push(...recuadro(ej.texto.split("\n").map((l) => P(l, { par: { spacing: { after: 80, line: 320 } } }))));

  if (ej.tipo === "completar") {
    if (ej.banco) out.push(...recuadro([new Paragraph({
      alignment: AlignmentType.CENTER, spacing: { after: 0 },
      children: [new TextRun({ text: ej.banco.map((w) => w.replace(/ /g, "\u00A0")).join("    /    "), font: FUENTE })],
    })]));
    ej.items.forEach((it, i) => {
      const partes = it.texto.split("___");
      const children = [];
      partes.forEach((p, k) => {
        children.push(new TextRun({ text: p, font: FUENTE }));
        if (k < partes.length - 1) {
          if (clave) children.push(respuestaRun(ej.libre ? "(respuesta libre)" : formatoRespuesta(it.resp[k], p)));
          else children.push(new TextRun({ text: " " + linea(ej.libre ? 22 : largoHueco(it.resp[k])) + " ", font: FUENTE }));
        }
      });
      out.push(item(i, children));
    });
  }

  if (ej.tipo === "elegir") {
    ej.items.forEach((it, i) => {
      const partes = it.texto.split("___");
      const children = [];
      if (clave) {
        if (partes.length > 1) {
          children.push(new TextRun({ text: partes[0], font: FUENTE }), respuestaRun(it.opciones[it.resp]), new TextRun({ text: partes.slice(1).join(""), font: FUENTE }));
        } else children.push(new TextRun({ text: it.texto + " ", font: FUENTE }), respuestaRun(it.opciones[it.resp]));
      } else {
        children.push(new TextRun({ text: partes.join(" ________ "), font: FUENTE }));
        children.push(new TextRun({ text: "      ( " + it.opciones.join("  /  ") + " )", font: FUENTE }));
      }
      out.push(item(i, children));
    });
  }

  if (ej.tipo === "vf") {
    ej.items.forEach((it, i) => out.push(item(i, [
      new TextRun({ text: it.texto + "   ", font: FUENTE }),
      clave ? respuestaRun(it.resp ? "T" : "F") : new TextRun({ text: "______", font: FUENTE }),
    ])));
  }

  if (ej.tipo === "ordenar") {
    ej.items.forEach((it, i) => {
      out.push(item(i, [new TextRun({ text: it.texto, font: FUENTE })], { spacing: { after: 40, line: 300 } }));
      out.push(new Paragraph({
        indent: { left: 480 }, spacing: { after: 200, line: 360 },
        children: [clave ? respuestaRun(it.resp) : new TextRun({ text: linea(48), font: FUENTE })],
      }));
    });
  }

  if (ej.tipo === "unir") {
    const der = mezclar(ej.pares.map((p, i) => ({ texto: p[1], i })), ej.id);
    if (clave) {
      ej.pares.forEach((p, i) => out.push(item(i, [new TextRun({ text: p[0] + "  →  ", font: FUENTE }), respuestaRun(p[1])])));
    } else {
      const c1 = Math.round(ANCHO * 0.42), c2 = Math.round(ANCHO * 0.16), c3 = ANCHO - c1 - c2;
      const filas = ej.pares.map((p, i) => new TableRow({
        cantSplit: true,
        children: [
          new TableCell({ width: { size: c1, type: WidthType.DXA }, borders: SIN_BORDES, verticalAlign: VerticalAlign.CENTER,
            children: [new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { before: 100, after: 100 }, children: [new TextRun({ text: `${i + 1}. ${p[0]}   ●`, font: FUENTE })] })] }),
          new TableCell({ width: { size: c2, type: WidthType.DXA }, borders: SIN_BORDES, children: [new Paragraph({ children: [] })] }),
          new TableCell({ width: { size: c3, type: WidthType.DXA }, borders: SIN_BORDES, verticalAlign: VerticalAlign.CENTER,
            children: [new Paragraph({ spacing: { before: 100, after: 100 }, children: [new TextRun({ text: `●   ${der[i].texto}`, font: FUENTE })] })] }),
        ],
      }));
      out.push(new Table({ width: { size: ANCHO, type: WidthType.DXA }, columnWidths: [c1, c2, c3], borders: SIN_BORDES, rows: filas }), vacio(120));
    }
  }
  return out;
}

/* ---------- Documento ---------- */
function documento(tituloCorto, cuerpo) {
  return new Document({
    creator: ESCUELA.nombre,
    title: tituloCorto,
    styles: {
      default: { document: { run: { font: FUENTE, size: T } } },
      paragraphStyles: [
        { id: "Title", name: "Title", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: FUENTE, size: 34, bold: true }, paragraph: { spacing: { before: 0, after: 80 }, keepNext: true } },
        { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: FUENTE, size: 28, bold: true }, paragraph: { spacing: { before: 240, after: 160 }, keepNext: true, outlineLevel: 0,
            border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "000000", space: 2 } } } },
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: FUENTE, size: 26, bold: true }, paragraph: { spacing: { before: 320, after: 120 }, keepNext: true, outlineLevel: 1 } },
      ],
    },
    numbering: {
      config: [{ reference: "vinetas", levels: [{ level: 0, format: LevelFormat.BULLET, text: "–", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 480, hanging: 280 } } } }] }],
    },
    sections: [{
      properties: { page: { size: A4, margin: { top: MARGEN, bottom: MARGEN, left: MARGEN, right: MARGEN, header: 500, footer: 500 } } },
      headers: { default: encabezado(tituloCorto) },
      footers: { default: pie() },
      children: cuerpo,
    }],
  });
}

const titulo = (texto, sub) => [
  new Paragraph({ style: "Title", children: [new TextRun(texto)] }),
  ...(sub ? [new Paragraph({ children: [new TextRun({ text: sub, font: FUENTE, italics: true })], spacing: { after: 200 } })] : []),
];

function listaContenidos(t) {
  return [
    P("**Contenidos:**", { par: { spacing: { after: 60 } } }),
    ...t.contenidos.map((c) => new Paragraph({ numbering: { reference: "vinetas", level: 0 }, children: runs(c), spacing: { after: 40 } })),
    vacio(120),
  ];
}

function cuadernillo(t) {
  return documento(`Cuadernillo ${t.titulo}`, [
    datosAlumno(false),
    ...titulo(`Cuadernillo de Inglés — ${t.titulo}`, `Champions Starter · ${t.unidad}`),
    ...listaContenidos(t),
    new Paragraph({ style: "Heading1", children: [new TextRun("Parte 1: Teoría")] }),
    P("Copiá cada tema en tu carpeta con su título y sus ejemplos.", { run: { italics: true } }),
    ...teoria(t),
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({ style: "Heading1", children: [new TextRun("Parte 2: Práctica")] }),
    ...t.practica.flatMap((ej, i) => ejercicioDocx(ej, i + 1, { clave: false, examen: false })),
  ]);
}

function examen(nombre, sub, ejercicios, { clave }) {
  const total = ejercicios.reduce((s, e) => s + (e.items?.length ?? e.pares.length), 0);
  return documento(clave ? `Clave — ${nombre}` : nombre, [
    ...(clave ? [] : [datosAlumno(true)]),
    ...titulo(clave ? `${nombre} — Clave de corrección` : nombre, clave ? null : sub),
    P(clave
      ? `Uso docente. Total: ${total} puntos (1 punto por respuesta correcta).`
      : `Leé con atención cada consigna antes de responder. Total: ${total} puntos.`, { run: { italics: true } }),
    ...ejercicios.flatMap((ej, i) => ejercicioDocx(ej, i + 1, { clave, examen: true })),
    ...(clave ? [] : [vacio(200), P(`Puntaje obtenido: ______ / ${total}`, { par: { alignment: AlignmentType.RIGHT } })]),
  ]);
}

function claveCuadernillo(t) {
  return documento(`Clave — Práctica ${t.titulo}`, [
    ...titulo(`Práctica ${t.titulo} — Clave de corrección`, "Uso docente"),
    ...t.practica.flatMap((ej, i) => ejercicioDocx(ej, i + 1, { clave: true, examen: false })),
  ]);
}

/* ---------- Escribir archivos ---------- */
const NOMBRES = { t1: "1er-trimestre", t2: "2do-trimestre", t3: "3er-trimestre" };
const tareas = [];
for (const t of TRIMESTRES) {
  const n = NOMBRES[t.id];
  tareas.push([path.join(SALIDA_ALUMNOS, `cuadernillo-${n}.docx`), cuadernillo(t)]);
  tareas.push([path.join(SALIDA_ALUMNOS, `examen-${n}.docx`), examen(t.examen.titulo, `Recuperatorio · Champions Starter · ${t.unidad}`, t.examen.ejercicios, { clave: false })]);
  tareas.push([path.join(SALIDA_DOCENTES, `clave-practica-${n}.docx`), claveCuadernillo(t)]);
  tareas.push([path.join(SALIDA_DOCENTES, `clave-examen-${n}.docx`), examen(t.examen.titulo, "Uso docente", t.examen.ejercicios, { clave: true })]);
}
tareas.push([path.join(SALIDA_ALUMNOS, "examen-final.docx"), examen(FINAL.titulo, "Todos los contenidos del año · Champions Starter · Welcome y Unit 1", FINAL.ejercicios, { clave: false })]);
tareas.push([path.join(SALIDA_DOCENTES, "clave-examen-final.docx"), examen(FINAL.titulo, "Uso docente", FINAL.ejercicios, { clave: true })]);

for (const [archivo, doc] of tareas) {
  fs.writeFileSync(archivo, await Packer.toBuffer(doc));
  console.log("✓", path.relative(RAIZ, archivo));
}
if (!LOGO) console.log("\n(Aviso: no se encontró public/img/logo.png — los documentos salieron sin logo.)");
