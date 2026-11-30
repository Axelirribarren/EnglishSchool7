// Aula virtual de Inglés — ESN7. Navegación por "#/ruta" (funciona sin servidor y sin conexión).
import { TRIMESTRES, FINAL, ESCUELA, DESCARGAS } from "./data/index.js";
import { crearEjercicio, cantidadItems } from "./ejercicios.js";
import { h, marcar, guardado } from "./util.js";

const app = document.getElementById("app");
const volver = document.getElementById("volver");

const porId = Object.fromEntries(TRIMESTRES.map((t) => [t.id, t]));
const nombreCorto = { t1: "1er Trimestre", t2: "2do Trimestre", t3: "3er Trimestre", final: "Examen Final" };

/* ---------------- Router ---------------- */
function rutear() {
  const partes = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const [a, b] = partes;
  let vista;
  if (!a) vista = inicio();
  else if (a === "final") vista = paginaExamen("final");
  else if (a === "descargas") vista = paginaDescargas();
  else if (a === "ayuda") vista = paginaAyuda();
  else if (porId[a] && !b) vista = paginaTrimestre(porId[a]);
  else if (porId[a] && b === "teoria") vista = paginaTeoria(porId[a]);
  else if (porId[a] && b === "practica") vista = paginaPractica(porId[a]);
  else if (porId[a] && b === "examen") vista = paginaExamen(a);
  else vista = noEncontrado();

  volver.hidden = !a;
  volver.href = a && b ? `#/${a}` : "#/";
  app.replaceChildren(vista);
  document.title = (vista.dataset.titulo ? vista.dataset.titulo + " · " : "") + "Inglés 1.er año · ESN7";
  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
}
window.addEventListener("hashchange", rutear);

/* ---------------- Helpers de vista ---------------- */
const hoja = (titulo, ...contenido) => {
  const el = h("article", { class: "hoja" }, ...contenido);
  el.dataset.titulo = titulo;
  return el;
};

function progresoTrimestre(t) {
  const d = guardado.leer().hechos || {};
  const hechos = t.practica.filter((e) => d[e.id]).length;
  return { hechos, total: t.practica.length };
}

function barra(hechos, total) {
  const pct = total ? Math.round((hechos / total) * 100) : 0;
  return h("div", { class: "barra", role: "progressbar", "aria-valuenow": pct, "aria-valuemin": 0, "aria-valuemax": 100 },
    h("span", { style: `width:${pct}%` }));
}

function botonesDescarga(id) {
  return h("ul", { class: "descargas" }, (DESCARGAS[id] || []).map((d) =>
    h("li", {},
      h("span", { class: "desc-titulo" }, d.titulo),
      h("span", { class: "desc-botones" },
        h("a", { class: "boton chico", href: `descargas/${d.archivo}.pdf`, download: "" }, "PDF"),
        h("a", { class: "boton chico secundario", href: `descargas/${d.archivo}.docx`, download: "" }, "Word"),
      ))));
}

/* ---------------- Inicio ---------------- */
function inicio() {
  const tarjetas = TRIMESTRES.map((t) => {
    const p = progresoTrimestre(t);
    return h("a", { class: "tarjeta", href: `#/${t.id}` },
      h("span", { class: "tarjeta-num" }, t.numero),
      h("span", { class: "tarjeta-cuerpo" },
        h("strong", {}, t.titulo),
        h("span", { class: "tarjeta-resumen" }, t.contenidos.join(" · ")),
        barra(p.hechos, p.total),
        h("span", { class: "tarjeta-progreso" }, `${p.hechos} de ${p.total} ejercicios hechos`),
      ));
  });
  return hoja("",
    h("header", { class: "portada" },
      h("p", { class: "sobretitulo" }, `${ESCUELA.materia} · ${ESCUELA.curso} · ${ESCUELA.ciclo}`),
      h("h1", {}, "Aula de Inglés"),
      h("p", {}, "Elegí el trimestre que te indicó tu profe. En cada uno vas a encontrar la ",
        h("strong", {}, "teoría"), " para copiar en la carpeta, la ", h("strong", {}, "práctica"),
        " con ejercicios y el ", h("strong", {}, "examen"), " para recuperar."),
    ),
    h("nav", { class: "tarjetas", "aria-label": "Trimestres" }, tarjetas,
      h("a", { class: "tarjeta final", href: "#/final" },
        h("span", { class: "tarjeta-num" }, "F"),
        h("span", { class: "tarjeta-cuerpo" },
          h("strong", {}, "Examen Final"),
          h("span", { class: "tarjeta-resumen" }, "Todos los temas del año, como en la mesa de examen.")))),
    h("div", { class: "pie-inicio" },
      h("a", { class: "boton secundario", href: "#/descargas" }, "Descargar todo para imprimir"),
      h("a", { class: "boton secundario", href: "#/ayuda" }, "¿Cómo se usa?")),
  );
}

/* ---------------- Trimestre ---------------- */
function paginaTrimestre(t) {
  const p = progresoTrimestre(t);
  const ex = (guardado.leer().examenes || {})[t.id];
  return hoja(t.titulo,
    h("p", { class: "sobretitulo" }, `Champions Starter · ${t.unidad}`),
    h("h1", {}, t.titulo),
    h("h2", { class: "chico" }, "Temas"),
    h("ul", { class: "temas" }, t.contenidos.map((c) => h("li", {}, c))),
    h("div", { class: "secciones" },
      h("a", { class: "seccion", href: `#/${t.id}/teoria` },
        h("strong", {}, "1. Teoría"), h("span", {}, "Leé y copiá en la carpeta.")),
      h("a", { class: "seccion", href: `#/${t.id}/practica` },
        h("strong", {}, "2. Práctica"), h("span", {}, `${p.hechos} de ${p.total} ejercicios hechos`), barra(p.hechos, p.total)),
      h("a", { class: "seccion", href: `#/${t.id}/examen` },
        h("strong", {}, "3. Examen"), h("span", {}, ex ? `Último resultado: ${ex.ok} de ${ex.total}` : "Para recuperar el trimestre.")),
    ),
    h("h2", { class: "chico" }, "Para imprimir"),
    botonesDescarga(t.id),
  );
}

/* ---------------- Teoría ---------------- */
function bloque(b) {
  switch (b.tipo) {
    case "p": return h("p", { html: marcar(b.texto) });
    case "nota": return h("p", { class: "nota", html: "<strong>Atención:</strong> " + marcar(b.texto) });
    case "lista": return h("ul", {}, b.items.map((i) => h("li", { html: marcar(i) })));
    case "ejemplos": return h("div", { class: "ejemplos" },
      b.titulo ? h("p", { class: "ejemplos-titulo" }, b.titulo) : null,
      h("ul", {}, b.items.map((i) => h("li", { html: marcar(i) }))));
    case "tabla": return h("div", { class: "tabla-envoltura" }, h("table", {},
      b.cabecera ? h("thead", {}, h("tr", {}, b.cabecera.map((c) => h("th", { html: marcar(c) })))) : null,
      h("tbody", {}, b.filas.map((f) => h("tr", {}, f.map((c) => h("td", { html: marcar(c) })))))));
    default: return null;
  }
}

function paginaTeoria(t) {
  return hoja(`Teoría · ${t.titulo}`,
    h("p", { class: "sobretitulo" }, t.titulo),
    h("h1", {}, "Teoría"),
    h("p", { class: "aviso" }, "Copiá cada tema en tu carpeta con el título y los ejemplos. También podés descargarlo para imprimir."),
    h("nav", { class: "indice", "aria-label": "Temas" },
      h("ol", {}, t.temas.map((tm) => h("li", {}, h("a", { href: `#/${t.id}/teoria`, onclick: (e) => { e.preventDefault(); document.getElementById(tm.id)?.scrollIntoView({ behavior: "smooth" }); } }, tm.titulo))))),
    t.temas.map((tm, i) => h("section", { class: "tema", id: tm.id },
      h("h2", {}, `${i + 1}. ${tm.titulo}`),
      tm.bloques.map(bloque))),
    h("div", { class: "fin-pagina" },
      h("a", { class: "boton", href: `#/${t.id}/practica` }, "Ir a la práctica →")),
  );
}

/* ---------------- Práctica ---------------- */
function paginaPractica(t) {
  const estado = h("p", { class: "estado-practica" });
  const actualizarEstado = () => {
    const p = progresoTrimestre(t);
    estado.replaceChildren(`Hechos: ${p.hechos} de ${p.total}`, barra(p.hechos, p.total));
  };
  actualizarEstado();

  const ejercicios = t.practica.map((ej, i) => {
    const e = crearEjercicio(ej, i + 1);
    const resultado = h("p", { class: "resultado", "aria-live": "polite" });
    const verResp = h("button", { type: "button", class: "boton secundario", hidden: true,
      onclick: () => { e.mostrarRespuestas(); verResp.hidden = true; } }, "Ver respuestas correctas");
    const previo = (guardado.leer().hechos || {})[ej.id];
    if (previo) resultado.textContent = `Ya lo hiciste: ${previo.ok} de ${previo.total} bien.`;
    e.el.append(h("div", { class: "acciones" },
      h("button", { type: "button", class: "boton",
        onclick: () => {
          const r = e.corregir();
          resultado.textContent = mensaje(r);
          resultado.className = "resultado " + (r.ok === r.total ? "todo-bien" : "");
          verResp.hidden = r.ok === r.total || ej.libre;
          guardado.actualizar((d) => { d.hechos = d.hechos || {}; d.hechos[ej.id] = r; });
          actualizarEstado();
        } }, "Corregir"),
      verResp,
      h("button", { type: "button", class: "boton texto",
        onclick: () => { e.reiniciar(); resultado.textContent = ""; verResp.hidden = true; } }, "Borrar"),
    ), resultado);
    return e.el;
  });

  return hoja(`Práctica · ${t.titulo}`,
    h("p", { class: "sobretitulo" }, t.titulo),
    h("h1", {}, "Práctica"),
    h("p", { class: "aviso" }, "Hacé los ejercicios en orden. Cuando termines cada uno, tocá ", h("strong", {}, "Corregir"), ". Si algo está mal, podés cambiarlo y corregir otra vez."),
    estado,
    ejercicios,
    h("div", { class: "fin-pagina" },
      h("a", { class: "boton secundario", href: `#/${t.id}/teoria` }, "← Repasar la teoría"),
      h("a", { class: "boton", href: `#/${t.id}/examen` }, "Ir al examen →")),
  );
}

function mensaje({ ok, total }) {
  if (ok === total) return `¡Excelente! ${ok} de ${total} correctas.`;
  if (ok >= total * 0.6) return `¡Bien! ${ok} de ${total} correctas. Revisá las marcadas con ✗.`;
  return `${ok} de ${total} correctas. Revisá la teoría e intentá de nuevo.`;
}

/* ---------------- Examen (trimestral y final) ---------------- */
function paginaExamen(id) {
  const esFinal = id === "final";
  const lista = esFinal ? FINAL.ejercicios : porId[id].examen.ejercicios;
  const titulo = esFinal ? FINAL.titulo : porId[id].examen.titulo;
  const total = lista.reduce((s, e) => s + cantidadItems(e), 0);
  const alumno = guardado.leer().alumno || {};

  const nombre = h("input", { type: "text", id: "nombre", autocomplete: "name", value: alumno.nombre || "" });
  const curso = h("select", { id: "curso" },
    h("option", { value: "" }, "Elegí…"),
    ["1.º A", "1.º C", "1.º D", "1.º F", "Otro"].map((c) => h("option", { value: c, selected: alumno.curso === c || null }, c)));

  const contenedor = h("div", { class: "examen" });
  const vista = hoja(titulo,
    h("p", { class: "sobretitulo" }, esFinal ? "Todos los temas del año" : porId[id].titulo),
    h("h1", {}, titulo),
    h("p", { class: "aviso" }, esFinal
      ? "Este examen tiene todos los temas del año. Hacelo con tranquilidad: no hay tiempo límite. Al final tocá Entregar y vas a ver tu resultado."
      : "Este es el examen para recuperar el trimestre. Hacelo con tranquilidad: no hay tiempo límite. Al final tocá Entregar y vas a ver tu resultado."),
    h("div", { class: "datos-alumno" },
      h("label", { for: "nombre" }, "Nombre y apellido", nombre),
      h("label", { for: "curso" }, "Curso", curso)),
    h("p", { class: "puntaje-total" }, `El examen tiene ${lista.length} actividades y ${total} puntos (1 punto por respuesta).`),
    contenedor,
    h("h2", { class: "chico" }, "Para imprimir"),
    botonesDescarga(id),
  );

  const ejercicios = lista.map((ej, i) => crearEjercicio(ej, i + 1));
  const resultado = h("div", { class: "resultado-examen", "aria-live": "polite", tabindex: "-1" });
  const entregar = h("button", { type: "button", class: "boton grande", onclick: corregirTodo }, "Entregar examen");
  contenedor.append(...ejercicios.map((e) => {
    e.el.prepend(h("span", { class: "puntos" }, `${cantidadItems(e.ej)} pts.`));
    return e.el;
  }), h("div", { class: "fin-pagina" }, entregar), resultado);

  function corregirTodo() {
    if (!nombre.value.trim()) {
      nombre.focus();
      nombre.classList.add("falta");
      nombre.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    nombre.classList.remove("falta");
    let ok = 0;
    const detalle = ejercicios.map((e, i) => { const r = e.corregir(); ok += r.ok; e.bloquear(true); e.mostrarRespuestas(); return { n: i + 1, ...r }; });
    const nota = Math.max(1, Math.round((ok / total) * 10));
    const fecha = new Date().toLocaleDateString("es-AR");
    guardado.actualizar((d) => {
      d.alumno = { nombre: nombre.value.trim(), curso: curso.value };
      d.examenes = d.examenes || {};
      d.examenes[id] = { ok, total, nota, fecha };
    });
    nombre.disabled = true; curso.disabled = true;
    entregar.hidden = true;
    resultado.replaceChildren(
      h("h2", {}, "Resultado"),
      h("dl", {},
        h("dt", {}, "Alumno/a"), h("dd", {}, nombre.value.trim()),
        h("dt", {}, "Curso"), h("dd", {}, curso.value || "—"),
        h("dt", {}, "Examen"), h("dd", {}, titulo),
        h("dt", {}, "Fecha"), h("dd", {}, fecha),
        h("dt", {}, "Respuestas correctas"), h("dd", {}, `${ok} de ${total}`),
        h("dt", {}, "Nota orientativa"), h("dd", { class: "nota-final" }, `${nota} / 10`)),
      h("table", { class: "detalle" },
        h("thead", {}, h("tr", {}, h("th", {}, "Actividad"), h("th", {}, "Correctas"))),
        h("tbody", {}, detalle.map((d) => h("tr", {}, h("td", {}, d.n), h("td", {}, `${d.ok} de ${d.total}`))))),
      h("p", {}, "Mostrale esta pantalla a tu profe o sacale una captura. Más arriba están marcadas las respuestas correctas."),
      h("div", { class: "acciones" },
        h("button", { type: "button", class: "boton secundario", onclick: () => rutear() }, "Hacer el examen de nuevo"),
        h("a", { class: "boton", href: esFinal ? "#/" : `#/${id}` }, "Volver")),
    );
    resultado.focus();
    resultado.scrollIntoView({ behavior: "smooth" });
  }
  return vista;
}

/* ---------------- Descargas y ayuda ---------------- */
function paginaDescargas() {
  return hoja("Descargas",
    h("h1", {}, "Descargas para imprimir"),
    h("p", { class: "aviso" }, "Los archivos están en blanco y negro, listos para imprimir. El PDF se abre en cualquier celular; el Word se puede editar."),
    [...TRIMESTRES.map((t) => [h("h2", { class: "chico" }, t.titulo), botonesDescarga(t.id)]),
      h("h2", { class: "chico" }, "Examen Final"), botonesDescarga("final")],
  );
}

function paginaAyuda() {
  return hoja("¿Cómo se usa?",
    h("h1", {}, "¿Cómo se usa?"),
    h("ol", { class: "pasos" },
      h("li", {}, h("strong", {}, "Entrá al trimestre "), "que te dijo tu profe (1er, 2do o 3er)."),
      h("li", {}, h("strong", {}, "Leé la teoría "), "y copiala en tu carpeta."),
      h("li", {}, h("strong", {}, "Hacé la práctica. "), "Completá y tocá Corregir. Lo que está bien aparece con ✓ y lo que está mal con ✗."),
      h("li", {}, h("strong", {}, "Si tenés que recuperar, "), "hacé el examen del trimestre. Al entregar vas a ver tu nota."),
      h("li", {}, h("strong", {}, "¿Preferís en papel? "), "En cada trimestre podés descargar el cuadernillo y el examen en PDF o Word."),
    ),
    h("h2", { class: "chico" }, "Instalar en el celular"),
    h("p", {}, "En Android (Chrome): menú ⋮ → \"Agregar a la pantalla principal\". En iPhone (Safari): botón Compartir → \"Agregar a inicio\". Así se abre como una app y funciona aunque no tengas internet."),
    h("p", { class: "nota" }, h("strong", {}, "Bibliografía: "), ESCUELA.bibliografia),
  );
}

function noEncontrado() {
  return hoja("No encontrado", h("h1", {}, "Página no encontrada"), h("p", {}, h("a", { href: "#/" }, "Volver al inicio")));
}

/* ---------------- Inicio de la app ---------------- */
rutear();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
