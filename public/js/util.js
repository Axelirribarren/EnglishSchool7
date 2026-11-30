// Utilidades compartidas: DOM, texto, mezcla con semilla y guardado local.

export function h(tag, attrs = {}, ...hijos) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === false || v == null) continue;
    if (k === "class") el.className = v;
    else if (k === "html") el.innerHTML = v;
    else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const hijo of hijos.flat(Infinity)) {
    if (hijo == null || hijo === false) continue;
    el.append(hijo instanceof Node ? hijo : document.createTextNode(String(hijo)));
  }
  return el;
}

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
export const escapar = (s) => String(s).replace(/[&<>"]/g, (c) => ESC[c]);

// **negrita** -> <strong>, saltos de línea -> <br>
export function marcar(texto) {
  return escapar(texto)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n/g, "<br>");
}

// Normaliza respuestas: minúsculas, apóstrofos rectos, espacios simples, sin puntuación final.
export function normalizar(s) {
  return String(s ?? "")
    .toLowerCase()
    .replace(/[’‘´`]/g, "'")
    .replace(/\s+/g, " ")
    .replace(/\s*-\s*/g, "-")
    .trim()
    .replace(/^[¿¡"]+|[.,!?;:"]+$/g, "")
    .trim();
}

export function esCorrecta(valor, resp) {
  const validas = Array.isArray(resp) ? resp : [resp];
  const v = normalizar(valor);
  return validas.some((r) => normalizar(r) === v);
}

export function primeraRespuesta(resp) {
  return Array.isArray(resp) ? resp[0] : resp;
}

// Respuesta para mostrar: con mayúscula si el espacio está al principio de la oración.
export function formatoRespuesta(resp, textoAntes = "") {
  const r = String(primeraRespuesta(resp));
  const antes = textoAntes.replace(/^.*?:\s+/, (m) => (/^[A-Za-zÁ-ú]+:\s+$/.test(m) ? "" : m)).trim();
  const inicio = antes === "" || /[.!?]$/.test(antes);
  return inicio ? r.charAt(0).toUpperCase() + r.slice(1) : r;
}

// Mezcla determinística: siempre el mismo orden para el mismo ejercicio
// (así coincide la versión web con la impresa).
function semilla(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function mezclar(lista, clave) {
  const r = semilla(clave);
  const a = lista.map((x, i) => ({ x, i }));
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  if (a.length > 1 && a.every((o, i) => o.i === i)) a.push(a.shift());
  return a.map((o) => o.x);
}

// Guardado local (el progreso queda solo en el celular / compu del alumno).
const CLAVE = "es7-ingles-v1";
export const guardado = {
  leer() {
    try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch { return {}; }
  },
  escribir(datos) {
    try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch { /* sin almacenamiento: no pasa nada */ }
  },
  actualizar(fn) {
    const d = this.leer();
    fn(d);
    this.escribir(d);
    return d;
  },
};
