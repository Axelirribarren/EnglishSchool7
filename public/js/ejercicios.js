// Motor de ejercicios. Cada tipo devuelve un objeto con:
//   el                 -> elemento HTML listo para insertar
//   corregir()         -> { ok, total } y marca cada ítem como bien / mal
//   mostrarRespuestas()-> muestra la respuesta correcta en los ítems mal
//   reiniciar()        -> deja el ejercicio en blanco
//   bloquear(si)       -> evita cambios (para el examen ya entregado)
import { h, marcar, esCorrecta, formatoRespuesta, mezclar, normalizar } from "./util.js";

const CONSTRUCTORES = { completar, elegir, unir, vf, ordenar };

export function crearEjercicio(ej, numero) {
  const fn = CONSTRUCTORES[ej.tipo];
  if (!fn) throw new Error("Tipo de ejercicio desconocido: " + ej.tipo);
  const cuerpo = fn(ej);
  const el = h("section", { class: "ejercicio", id: ej.id, "data-tipo": ej.tipo },
    h("h3", { class: "ej-consigna" }, h("span", { class: "ej-num" }, `${numero}.`), " ", ej.consigna),
    ej.texto ? h("div", { class: "lectura", html: marcar(ej.texto) }) : null,
    cuerpo.el,
  );
  return { ...cuerpo, el, ej };
}

function marcarItem(fila, ok) {
  fila.classList.remove("bien", "mal");
  fila.classList.add(ok ? "bien" : "mal");
  let icono = fila.querySelector(":scope > .icono");
  if (!icono) { icono = h("span", { class: "icono", "aria-hidden": "true" }); fila.append(icono); }
  icono.textContent = ok ? "✓" : "✗";
  fila.setAttribute("aria-label", ok ? "Correcto" : "Incorrecto");
}
function limpiarItem(fila) {
  fila.classList.remove("bien", "mal");
  fila.querySelector(":scope > .icono")?.remove();
  fila.querySelector(":scope > .solucion")?.remove();
  fila.removeAttribute("aria-label");
}
function ponerSolucion(fila, texto) {
  if (fila.querySelector(":scope > .solucion")) return;
  fila.append(h("span", { class: "solucion" }, "Respuesta: ", h("strong", {}, texto)));
}

/* ---------- COMPLETAR ---------- */
function completar(ej) {
  let ultimo = null;
  const filas = [];
  const banco = ej.banco
    ? h("div", { class: "banco", role: "group", "aria-label": "Palabras para usar" },
        h("span", { class: "banco-titulo" }, "Palabras:"),
        ej.banco.map((p) => h("button", {
          type: "button", class: "chip",
          onclick: () => {
            const destino = (ultimo && !ultimo.disabled) ? ultimo : filas.flatMap((f) => f.inputs).find((i) => !i.value && !i.disabled);
            if (!destino) return;
            destino.value = p;
            destino.dispatchEvent(new Event("input"));
            const todos = filas.flatMap((f) => f.inputs);
            const sig = todos.slice(todos.indexOf(destino) + 1).find((i) => !i.value);
            ultimo = sig || null;
            sig?.focus({ preventScroll: true });
          },
        }, p)))
    : null;

  const lista = h("ol", { class: "items" });
  ej.items.forEach((it, idx) => {
    const partes = it.texto.split("___");
    const inputs = [];
    const fila = h("li", { class: "item" });
    const linea = h("span", { class: "linea" });
    partes.forEach((parte, i) => {
      linea.append(document.createTextNode(parte));
      if (i < partes.length - 1) {
        // Todos los espacios arrancan igual (no "regalan" el largo de la respuesta) y crecen al escribir.
        const base = ej.libre ? 14 : 9;
        const inp = h("input", {
          type: "text", class: "hueco", autocomplete: "off", autocapitalize: "off", spellcheck: "false",
          "aria-label": `Espacio ${idx + 1}`, style: `width:${base}ch`,
          onfocus: (e) => (ultimo = e.target),
          oninput: (e) => { e.target.style.width = Math.min(Math.max(base, e.target.value.length + 2), 24) + "ch"; limpiarItem(fila); },
        });
        inputs.push(inp);
        linea.append(inp);
      }
    });
    fila.append(linea);
    lista.append(fila);
    filas.push({ fila, inputs, it });
  });

  return {
    el: h("div", {}, banco, lista),
    corregir() {
      let ok = 0;
      for (const { fila, inputs, it } of filas) {
        const bien = ej.libre
          ? inputs.every((i) => normalizar(i.value).length > 0)
          : inputs.every((inp, i) => esCorrecta(inp.value, it.resp[i]));
        if (bien) ok++;
        marcarItem(fila, bien);
      }
      return { ok, total: filas.length };
    },
    mostrarRespuestas() {
      if (ej.libre) return;
      for (const { fila, it } of filas) {
        if (!fila.classList.contains("mal")) continue;
        const partes = it.texto.split("___");
        ponerSolucion(fila, it.resp.map((r, k) => formatoRespuesta(r, partes[k])).join(" / "));
      }
    },
    reiniciar() { for (const f of filas) { f.inputs.forEach((i) => (i.value = "")); limpiarItem(f.fila); } },
    bloquear(si) { for (const f of filas) f.inputs.forEach((i) => (i.disabled = si)); banco?.querySelectorAll("button").forEach((b) => (b.disabled = si)); },
  };
}

/* ---------- ELEGIR (opción múltiple) ---------- */
function elegir(ej) {
  const filas = [];
  const lista = h("ol", { class: "items" });
  ej.items.forEach((it) => {
    const estado = { elegido: null };
    const hueco = h("span", { class: "hueco-elegir" }, "_____");
    const partes = it.texto.split("___");
    const linea = partes.length > 1
      ? h("span", { class: "linea" }, partes[0], hueco, partes.slice(1).join("___"))
      : h("span", { class: "linea" }, it.texto, " ", hueco);
    const botones = it.opciones.map((op, i) => h("button", {
      type: "button", class: "opcion", "aria-pressed": "false",
      onclick: () => {
        estado.elegido = i;
        botones.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
        hueco.textContent = op;
        hueco.classList.add("lleno");
        limpiarItem(fila);
      },
    }, op));
    const fila = h("li", { class: "item" }, linea, h("div", { class: "opciones" }, botones));
    lista.append(fila);
    filas.push({ fila, it, estado, botones, hueco });
  });
  return {
    el: lista,
    corregir() {
      let ok = 0;
      for (const f of filas) { const b = f.estado.elegido === f.it.resp; if (b) ok++; marcarItem(f.fila, b); }
      return { ok, total: filas.length };
    },
    mostrarRespuestas() { for (const f of filas) if (f.fila.classList.contains("mal")) ponerSolucion(f.fila, f.it.opciones[f.it.resp]); },
    reiniciar() {
      for (const f of filas) {
        f.estado.elegido = null; f.botones.forEach((b) => b.setAttribute("aria-pressed", "false"));
        f.hueco.textContent = "_____"; f.hueco.classList.remove("lleno"); limpiarItem(f.fila);
      }
    },
    bloquear(si) { for (const f of filas) f.botones.forEach((b) => (b.disabled = si)); },
  };
}

/* ---------- VERDADERO / FALSO ---------- */
function vf(ej) {
  return elegir({
    ...ej,
    items: ej.items.map((it) => ({ texto: it.texto, opciones: ["True", "False"], resp: it.resp ? 0 : 1 })),
  });
}

/* ---------- UNIR CON FLECHAS ---------- */
function unir(ej) {
  const izq = ej.pares.map((p, i) => ({ texto: p[0], i }));
  const der = mezclar(ej.pares.map((p, i) => ({ texto: p[1], i })), ej.id);
  const uniones = new Map(); // índice izquierda -> índice derecha (de la pareja original)
  let seleccion = null; // { lado, i }

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "flechas");
  svg.setAttribute("aria-hidden", "true");

  const boton = (lado, item) => h("button", {
    type: "button", class: `unir-item ${lado}`, "data-i": item.i,
    onclick: () => tocar(lado, item.i),
  }, lado === "izq" ? [h("span", { class: "texto" }, item.texto), h("span", { class: "punto" })] : [h("span", { class: "punto" }), h("span", { class: "texto" }, item.texto)]);

  const colIzq = h("div", { class: "col" }, izq.map((it) => boton("izq", it)));
  const colDer = h("div", { class: "col" }, der.map((it) => boton("der", it)));
  const caja = h("div", { class: "unir" }, colIzq, h("div", { class: "medio" }), colDer, svg);
  const ayuda = h("p", { class: "ayuda" }, "Tocá una palabra de la izquierda y después su pareja de la derecha. Para borrar una flecha, tocá la palabra otra vez.");

  const btn = (lado, i) => (lado === "izq" ? colIzq : colDer).querySelector(`[data-i="${i}"]`);
  let bloqueado = false;

  function tocar(lado, i) {
    if (bloqueado) return;
    caja.classList.remove("corregido");
    caja.querySelectorAll(".unir-item").forEach((b) => b.classList.remove("bien", "mal"));
    // Si ya estaba unido, se desune.
    if (lado === "izq" && uniones.has(i) && !seleccion) { uniones.delete(i); return dibujar(); }
    if (lado === "der" && !seleccion) {
      const k = [...uniones].find(([, d]) => d === i)?.[0];
      if (k != null) { uniones.delete(k); return dibujar(); }
    }
    if (!seleccion || seleccion.lado === lado) {
      seleccion = { lado, i };
    } else {
      const a = lado === "izq" ? i : seleccion.i;
      const b = lado === "der" ? i : seleccion.i;
      for (const [k, d] of uniones) if (d === b) uniones.delete(k);
      uniones.set(a, b);
      seleccion = null;
    }
    dibujar();
  }

  function dibujar() {
    caja.querySelectorAll(".unir-item").forEach((b) => b.classList.remove("activo", "unido"));
    if (seleccion) btn(seleccion.lado, seleccion.i)?.classList.add("activo");
    svg.querySelectorAll("line").forEach((l) => l.remove());
    const base = caja.getBoundingClientRect();
    svg.setAttribute("width", base.width);
    svg.setAttribute("height", base.height);
    for (const [a, b] of uniones) {
      const bi = btn("izq", a), bd = btn("der", b);
      bi.classList.add("unido"); bd.classList.add("unido");
      const p1 = bi.querySelector(".punto").getBoundingClientRect();
      const p2 = bd.querySelector(".punto").getBoundingClientRect();
      const linea = document.createElementNS("http://www.w3.org/2000/svg", "line");
      linea.setAttribute("x1", p1.left + p1.width / 2 - base.left);
      linea.setAttribute("y1", p1.top + p1.height / 2 - base.top);
      linea.setAttribute("x2", p2.left + p2.width / 2 - base.left);
      linea.setAttribute("y2", p2.top + p2.height / 2 - base.top);
      if (caja.classList.contains("corregido")) linea.setAttribute("class", a === b ? "bien" : "mal");
      svg.append(linea);
    }
  }

  new ResizeObserver(() => dibujar()).observe(caja);

  return {
    el: h("div", {}, ayuda, caja),
    corregir() {
      let ok = 0;
      caja.classList.add("corregido");
      for (const it of izq) {
        const bien = uniones.get(it.i) === it.i;
        if (bien) ok++;
        btn("izq", it.i).classList.toggle("bien", bien);
        btn("izq", it.i).classList.toggle("mal", !bien);
      }
      dibujar();
      return { ok, total: izq.length };
    },
    mostrarRespuestas() {
      uniones.clear();
      izq.forEach((it) => uniones.set(it.i, it.i));
      dibujar();
      caja.classList.add("solucion-vista");
    },
    reiniciar() {
      uniones.clear(); seleccion = null; caja.classList.remove("corregido", "solucion-vista");
      caja.querySelectorAll(".unir-item").forEach((b) => b.classList.remove("bien", "mal"));
      dibujar();
    },
    bloquear(si) { bloqueado = si; caja.querySelectorAll("button").forEach((b) => (b.disabled = si)); },
  };
}

/* ---------- ORDENAR PALABRAS ---------- */
function ordenar(ej) {
  const filas = [];
  const lista = h("ol", { class: "items" });
  ej.items.forEach((it, n) => {
    const palabras = it.texto.split("/").map((s) => s.trim()).filter((s) => s && !/^[?.!]$/.test(s));
    const cierre = /\?\s*$/.test(it.texto) ? "?" : "";
    const fichas = mezclar(palabras.map((p, i) => ({ p, i })), ej.id + n);
    const elegidas = [];
    const respuesta = h("div", { class: "orden-respuesta", "aria-live": "polite" });
    const pozo = h("div", { class: "orden-pozo" });
    const fila = h("li", { class: "item" },
      h("span", { class: "linea pista" }, it.texto),
      respuesta, pozo);
    let bloqueado = false;
    function pintar() {
      respuesta.replaceChildren(
        ...elegidas.map((f) => h("button", { type: "button", class: "chip elegida", disabled: bloqueado || null,
          onclick: () => { elegidas.splice(elegidas.indexOf(f), 1); limpiarItem(fila); pintar(); } }, f.p)),
        elegidas.length ? h("span", { class: "cierre" }, cierre) : h("span", { class: "vacio" }, "Tocá las palabras en orden…"),
      );
      pozo.replaceChildren(...fichas.filter((f) => !elegidas.includes(f)).map((f) =>
        h("button", { type: "button", class: "chip", disabled: bloqueado || null,
          onclick: () => { elegidas.push(f); limpiarItem(fila); pintar(); } }, f.p)));
    }
    pintar();
    lista.append(fila);
    filas.push({
      fila, it,
      valor: () => elegidas.map((f) => f.p).join(" "),
      completo: () => elegidas.length === palabras.length,
      limpiar: () => { elegidas.length = 0; pintar(); },
      bloquear: (si) => { bloqueado = si; pintar(); },
    });
  });
  const sinSignos = (s) => normalizar(s).replace(/[?.!]/g, "").trim();
  return {
    el: lista,
    corregir() {
      let ok = 0;
      for (const f of filas) { const b = f.completo() && sinSignos(f.valor()) === sinSignos(f.it.resp); if (b) ok++; marcarItem(f.fila, b); }
      return { ok, total: filas.length };
    },
    mostrarRespuestas() { for (const f of filas) if (f.fila.classList.contains("mal")) ponerSolucion(f.fila, f.it.resp); },
    reiniciar() { for (const f of filas) { f.limpiar(); limpiarItem(f.fila); } },
    bloquear(si) { for (const f of filas) f.bloquear(si); },
  };
}

export function cantidadItems(ej) {
  return ej.items?.length ?? ej.pares?.length ?? 0;
}
