"use strict";
/* =========================================================================
   TRAMAS DEL TRÁNSITO · script único para index.html y visualizacion.html (V4)
   Clase 7: JavaScript externo; variables, funciones, objetos, querySelector,
   manejo del DOM y eventos (addEventListener).
   Organización:
     1. Configuración central (colores, tiempos, niveles)
     2. Utilidades
     3. HTML 1: láminas, portada estática y flechas moradas
     4. HTML 2: carga de datos (empíricos y simulación por separado)
     5. HTML 2: construcción de las tramas (un mismo componente para ambos territorios)
     6. HTML 2: estado, transiciones y navegación (azul / lila)
     7. HTML 2: paneles de datos
     8. Arranque
   ========================================================================= */

/* ---------- 1. CONFIGURACIÓN CENTRAL ---------- */
const CONFIG = {
  // Correspondencia explícita Excel → interfaz (no altera la clasificación empírica)
  categorias: {
    facil:   { excel: "verde",    nombre: "Tránsito fácil",   corto: "fácil",   css: "var(--facil)" },
    medio:   { excel: "amarillo", nombre: "Tránsito medio",   corto: "medio",   css: "var(--medio)" },
    dificil: { excel: "rojo",     nombre: "Tránsito difícil", corto: "difícil", css: "var(--dificil)" }
  },
  ordenTonos: ["dificil", "medio", "facil"],
  niveles: [
    { id: "tono",       num: "01", nombre: "Tono",       comp: "Tránsito",                   ind: "Tonalidad predominante" },
    { id: "cuerpo",     num: "02", nombre: "Cuerpo",     comp: "Volumen de franjas",         ind: "Volumen de franjas" },
    { id: "superficie", num: "03", nombre: "Superficie", comp: "Condiciones del entorno",    ind: "Condiciones del entorno" },
    { id: "sensacion",  num: "04", nombre: "Sensación",  comp: "Experiencias mencionadas",   ind: "Experiencias mencionadas" }
  ],
  // Tiempos en ms (intervalos de referencia del encargo; se copian a variables CSS)
  tiempos: { separar: 1000, inclinar: 1000, elevar: 620, replegar: 520, franja: 650, panel: 340,
             autoCapas: 1150, salidaHover: 220, salidaResalte: 180, retardoTanda: 24, resalte: 300 },
  geometria: { grosorH: 8.2, grosorV: 5.8, saltoTanda: .0125 },
  // Referencias de orientación (solo representación visual: no son unidades de datos ni controles).
  // Prat, Sotomayor y Serrano se rotulan una sola vez, sobre la segunda franja horizontal superior.
  // [texto, eje, posición del eje (%), punto a lo largo de la franja (%)]
  rotulos: {
    bp: [["Prat", "h", 14.5, 11], ["Sotomayor", "h", 14.5, 29], ["Serrano", "h", 14.5, 69],
         ["Cochrane", "h", 38, 25], ["Blanco", "h", 66, 26], ["Errázuriz", "h", 90, 50],
         ["Sotomayor 1", "v", 16.5, 79], ["Sotomayor 2", "v", 35.7, 58], ["Almirante Muñoz", "v", 54.4, 58],
         ["Almirante Goñi", "v", 65, 79], ["Almirante Pérez", "v", 74, 45], ["Clave", "v", 83.8, 79],
         ["Echaurren", "v", 92, 45]],
    ba: []   // se completa con la cartografía verificada de Buenos Aires
  }
};

/* ---------- 2. UTILIDADES ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const movimientoReducido = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const plural = (n, uno, varios) => (n === 1 ? uno : varios);
function aplicarTiempos() {
  const r = document.documentElement.style;
  r.setProperty("--t-separar", CONFIG.tiempos.separar + "ms");
  r.setProperty("--t-inclinar", CONFIG.tiempos.inclinar + "ms");
  r.setProperty("--t-elevar", CONFIG.tiempos.elevar + "ms");
  r.setProperty("--t-replegar", CONFIG.tiempos.replegar + "ms");
  r.setProperty("--t-franja", CONFIG.tiempos.franja + "ms");
  r.setProperty("--t-panel", CONFIG.tiempos.panel + "ms");
  r.setProperty("--t-resalte", CONFIG.tiempos.resalte + "ms");
}
/* Pseudoaleatorio determinista: la misma trama en cada visita */
function semilla(texto) { let h = 2166136261; for (const c of texto) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; }

const ICONOS = {
  estado: '<path d="M9 3 5 21M15 3l4 18M12 4v2.5M12 9.5v3M12 15.5v4"/><path d="M3 21h18"/>',
  cruces: '<rect x="7" y="2.5" width="10" height="5.5" rx="1"/><path d="M12 8v4M10 10h4"/><path d="M5 21l1.5-6M9.5 21l.8-6M14.5 21l-.8-6M19 21l-1.5-6"/>',
  ruido: '<path d="M4 9.5v5h3.5L13 19V5L7.5 9.5z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>',
  iluminacion: '<path d="M7 21V9a4 4 0 0 1 4-4h3"/><path d="M12.5 5h6l-1.5 3h-3z"/><path d="M14.5 10.5l-1 1.5M16 11v2M17.5 10.5l1 1.5"/>',
  descanso: '<path d="M3 9.5h18M3.5 13.5h17M6 13.5V19M18 13.5V19M5 9.5V6.5h14v3"/>',
  otro: '<path d="M12 5v14M5 12h14"/>',
  persona: '<circle cx="12" cy="7.5" r="3.7"/><path d="M4.5 21v-1.5a7.5 7.5 0 0 1 15 0V21z"/>',
  ojo: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>'
};
const icono = (k) => `<svg class="icono" viewBox="0 0 24 24" aria-hidden="true">${ICONOS[k] || ""}</svg>`;

/* =========================================================================
   3. HTML 1 · El estudio (cuatro láminas)
   ========================================================================= */
/* Tejido estático de la portada: grilla muestreada del wireframe (columnas × filas). Sin animación. */
const TEJIDO = {
  columnas: [102, 114, 114, 115, 114, 115, 114, 115, 114, 114, 115, 114, 115, 114, 114, 115, 102],
  tiposColumna: "ABCCDCBDCBADBCCBC",
  filas: [109, 114, 115, 116, 97, 97, 114, 90, 115, 113],
  tiposFila: [1, 2, 3, 2, 0, 0, 1, 0, 3, 2],
  colores: [ // fila → A B C D
    ["#d4e5e8", "#d8d1e0", "#c3b2c6", "#f1f6f7"],
    ["#c3cbd8", "#c7b9d1", "#b29bb8", "#d8d1e0"],
    ["#c1dadf", "#c4c6d7", "#b0a7bc", "#d4e5e8"],
    ["#b5b7c7", "#b8a4bf", "#a488a7", "#c3b2c6"]
  ]
};
function tejerPortada(el) {
  el.style.gridTemplateColumns = TEJIDO.columnas.map((c) => c + "fr").join(" ");
  el.style.gridTemplateRows = TEJIDO.filas.map((f) => f + "fr").join(" ");
  const frag = document.createDocumentFragment();
  TEJIDO.tiposFila.forEach((tf) => {
    [...TEJIDO.tiposColumna].forEach((tc) => {
      const i = document.createElement("i");
      i.style.background = TEJIDO.colores[tf]["ABCD".indexOf(tc)];
      frag.append(i);
    });
  });
  el.append(frag);
}
function iniciarEstudio() {
  const LAMINAS = ["portada", "pregunta", "territorios", "instrumentos"];
  let actual = 0;
  tejerPortada($(".tejido"));
  const mostrar = (i, enfocar = true) => {
    actual = Math.max(0, Math.min(LAMINAS.length - 1, i));
    const id = LAMINAS[actual];
    $$(".lamina").forEach((s) => {
      const activa = s.id === id;
      s.classList.toggle("activa", activa);
      s.toggleAttribute("inert", !activa);
      s.setAttribute("aria-hidden", String(!activa));
    });
    document.body.dataset.lamina = id;
    $("#anterior").hidden = actual === 0;
    $("#siguiente").hidden = actual >= LAMINAS.length - 1;
    $("#explorar").hidden = actual !== LAMINAS.length - 1;
    $(".pie").toggleAttribute("inert", actual === 0);
    if (location.hash.slice(1) !== id) history.replaceState(null, "", "#" + id);
    if (enfocar) { const t = $(`#${id} h1, #${id} h2`); t.tabIndex = -1; t.focus({ preventScroll: true }); }
  };
  $("[data-ir]").addEventListener("click", () => mostrar(1));
  $("#anterior").addEventListener("click", () => mostrar(actual - 1));
  $("#siguiente").addEventListener("click", () => mostrar(actual + 1));
  $("#explorar").addEventListener("click", (e) => {      // continuidad hacia HTML 2
    if (movimientoReducido()) return;
    e.preventDefault();
    const destino = e.currentTarget.href;   // currentTarget deja de existir fuera del evento
    document.body.classList.add("saliendo");
    setTimeout(() => { location.href = destino; }, 380);
  });
  addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") mostrar(actual + 1);
    if (e.key === "ArrowLeft" || e.key === "PageUp") mostrar(actual - 1);
  });
  addEventListener("hashchange", () => mostrar(Math.max(0, LAMINAS.indexOf(location.hash.slice(1)))));
  addEventListener("pageshow", () => document.body.classList.remove("saliendo"));
  mostrar(Math.max(0, LAMINAS.indexOf(location.hash.slice(1))), false);
}

/* =========================================================================
   4. HTML 2 · DATOS (empíricos y simulación en archivos separados)
   ========================================================================= */
const TER = {
  bp: { id: "bp", nombre: "Barrio Puerto", lugar: "Valparaíso, Chile.", simulado: false, unidades: [], franjas: [], porId: {} },
  ba: { id: "ba", nombre: "Buenos Aires", lugar: "Argentina.", simulado: true, unidades: [], franjas: [], porId: {} }
};
let DATOS = null;   // datos públicos de Barrio Puerto (data/datos-publicos.json)

/* Carga: JSON por fetch (servidor local o publicación estática). Si se abre con doble clic (file://)
   se usa la copia data/*.js generada por el mismo script de procesamiento. */
async function cargarJSON(nombre, global) {
  try {
    const r = await fetch(`data/${nombre}.json`, { cache: "no-cache" });
    if (!r.ok) throw new Error(r.status);
    return await r.json();
  } catch (err) {
    await new Promise((ok, fallo) => {
      const s = document.createElement("script");
      s.src = `data/${nombre}.js`; s.onload = ok; s.onerror = fallo; document.head.append(s);
    });
    if (!window[global]) throw err;
    return window[global];
  }
}
function predominio(conteo) {
  const m = Math.max(...Object.values(conteo));
  return m > 0 ? Object.keys(conteo).filter((c) => conteo[c] === m) : [];
}
function prepararTerritorio(t, unidades, franjas) {
  t.unidades = unidades.map((u) => {
    const conteo = u.conteo || { facil: 0, medio: 0, dificil: 0 };
    if (!u.conteo) franjas.filter((f) => f.unidad === u.id).forEach((f) => (conteo[f.cat] += f.n));
    const pred = u.predominio || predominio(conteo);
    // orden de los dos colores de una predominancia mixta: de menor a mayor dificultad
    const orden = ["facil", "medio", "dificil"];
    const p = [...pred].sort((a, b) => orden.indexOf(a) - orden.indexOf(b));
    return { ...u, conteo, predominio: pred, mixta: pred.length > 1, p1: p[0], p2: p[p.length - 1],
             total: Object.values(conteo).reduce((a, b) => a + b, 0),
             capas: t.simulado ? ["tono", "cuerpo"] : u.capas };
  });
  t.porId = Object.fromEntries(t.unidades.map((u) => [u.id, u]));
  t.franjas = franjas.filter((f) => f.unidad && t.porId[f.unidad]);   // sin ubicación verificable: se conserva en los datos, no se dibuja
}

/* =========================================================================
   5. HTML 2 · CONSTRUCCIÓN DE LAS TRAMAS
   ========================================================================= */
const TANDAS = {};
function construirTrama(t) {
  const cont = $("#t-" + t.id);
  cont.innerHTML = "";
  const placa = document.createElement("div"); placa.className = "placa";
  const estira = document.createElement("div"); estira.className = "estira";
  placa.append(estira); cont.append(placa);
  const azar = semilla(t.id);
  const G = CONFIG.geometria;
  const tandas = [...new Set(t.franjas.map((f) => f.tanda))].sort();
  TANDAS[t.id] = tandas;

  // Planos comparativos (Sensación en la base → Superficie → Cuerpo; Tono = las franjas elevadas)
  estira.insertAdjacentHTML("beforeend", `
    <div class="plano plano-sensacion" data-capa="sensacion" role="button" tabindex="-1" aria-label="Nivel 04 Sensación">${sensacionSVG(azar)}</div>
    <div class="plano plano-superficie" data-capa="superficie" role="button" tabindex="-1" aria-label="Nivel 03 Superficie"></div>
    <div class="plano plano-cuerpo" data-capa="cuerpo" role="button" tabindex="-1" aria-label="Nivel 02 Cuerpo"></div>`);

  // Franjas: una por franja física (columna «Cantidad» expandida). Posición abstracta + leve desfase.
  const frag = document.createDocumentFragment();
  const vistos = {};
  t.franjas.forEach((f) => {
    const u = t.porId[f.unidad];
    for (let k = 0; k < f.n; k++) {
      const idx = (vistos[u.id] = (vistos[u.id] || 0) + 1);
      const el = document.createElement("i");
      el.className = "franja " + u.eje;
      el.dataset.u = u.id;
      el.dataset.capa = "tono";   // solo recibe el puntero en la vista de capas y si está dentro del tono
      const dPerp = ((idx * 37) % 7 - 3) * .32 + (azar() - .5) * .5;
      const dLarg = ((idx * 53) % 5 - 2) * .35;
      const [a, b] = f.ext || u.ext;
      const g = u.eje === "h" ? G.grosorH : G.grosorV;
      el.style.cssText = u.eje === "h"
        ? `left:${a + dLarg}%;width:${b - a}%;top:${u.pos - g / 2 + dPerp}%;height:${g}%;`
        : `top:${a + dLarg}%;height:${b - a}%;left:${u.pos - g / 2 + dPerp}%;width:${g}%;`;
      const ti = Math.max(0, tandas.indexOf(f.tanda));
      el.style.setProperty("--c", CONFIG.categorias[f.cat].css);
      el.style.setProperty("--p1", CONFIG.categorias[u.p1]?.css || "var(--gris-franja)");
      el.style.setProperty("--p2", CONFIG.categorias[u.p2]?.css || "var(--gris-franja)");
      el.style.setProperty("--zt", `calc(var(--W) * ${(G.saltoTanda * (ti + 1)).toFixed(4)})`);
      el.style.setProperty("--retardo", ti * CONFIG.tiempos.retardoTanda + "ms");
      frag.append(el);
    }
  });
  estira.append(frag);
  estira.insertAdjacentHTML("beforeend",
    `<div class="plano plano-tono" data-capa="tono" role="button" tabindex="-1" aria-label="Nivel 01 Tono"></div>`);

  // Zonas seleccionables (una por unidad): área estable, invisible, sobre cada franja
  const zonas = document.createElement("div"); zonas.className = "zonas";
  t.unidades.forEach((u) => {
    const z = document.createElement("button");
    z.type = "button"; z.className = "zona"; z.dataset.u = u.id; z.tabIndex = -1;
    z.style.cssText = rect(u, 1.6);
    z.setAttribute("aria-label", etiquetaZona(t, u));
    zonas.append(z);
  });
  // Anclas de los rótulos: dos puntos en el plano por calle, para ubicar y orientar el texto en pantalla
  const anclas = document.createElement("div"); anclas.className = "anclas"; anclas.setAttribute("aria-hidden", "true");
  const capa2d = document.createElement("div"); capa2d.className = "rotulos-2d"; capa2d.dataset.t = t.id; capa2d.setAttribute("aria-hidden", "true");
  (CONFIG.rotulos[t.id] || []).forEach(([texto, eje, pos, a], i) => {
    const p = eje === "h" ? [[a, pos], [a + 4, pos]] : [[pos, a], [pos, a + 4]];
    p.forEach(([x, y], k) => { const m = document.createElement("i"); m.className = "ancla"; m.dataset.r = i; m.dataset.k = k;
      m.style.cssText = `left:${x}%;top:${y}%`; anclas.append(m); });
    const r = document.createElement("span"); r.className = "rotulo-calle"; r.dataset.r = i; r.textContent = texto;
    capa2d.append(r);
  });
  $("#viz").append(capa2d);
  const toque = document.createElement("button");
  toque.type = "button"; toque.className = "toque"; toque.tabIndex = -1;
  toque.setAttribute("aria-label", "Desglosar la trama por tandas");
  estira.append(zonas, anclas, toque);
  // Índice franjas por unidad: el resaltado solo toca las franjas que cambian
  t.franjasPorUnidad = {};
  $$(`#t-${t.id} .franja`).forEach((f) => (t.franjasPorUnidad[f.dataset.u] = t.franjasPorUnidad[f.dataset.u] || []).push(f));
}

/* Rótulos en pantalla: se proyectan desde dos anclas del plano, de modo que siguen la franja
   (posición y dirección en perspectiva) pero con letra plana, legible y de tamaño estable. */
let siguiendoRotulos = 0;
function colocarRotulos() {
  const t = S.territorio, capa = t && $(`.rotulos-2d[data-t="${t}"]`);
  $$(".rotulos-2d").forEach((c) => c.classList.toggle("visible", c === capa && ["datos", "calle"].includes(S.vista)));
  if (!capa || !["datos", "calle"].includes(S.vista)) return;
  const base = $("#viz").getBoundingClientRect();
  const centro = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2 - base.left, r.top + r.height / 2 - base.top]; };
  $$(".rotulo-calle", capa).forEach((r) => {
    const [a, b] = [0, 1].map((k) => centro($(`#t-${t} .ancla[data-r="${r.dataset.r}"][data-k="${k}"]`)));
    let ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
    if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
    r.style.transform = `translate(${a[0].toFixed(1)}px, ${a[1].toFixed(1)}px) rotate(${ang.toFixed(1)}deg) translate(-50%, -50%)`;
  });
  // En pantallas pequeñas se omiten, por orden de prioridad, los rótulos que no caben sin superponerse.
  // Depende solo del tamaño de la trama (nunca del cursor), así que el conjunto visible es estable.
  const cajas = [];
  $$(".rotulo-calle", capa).forEach((r) => {
    const m = new DOMMatrix(getComputedStyle(r).transform), w = r.offsetWidth, h = r.offsetHeight;
    const caja = [[0, 0], [w, 0], [w, h], [0, h]].map(([x, y]) => { const q = m.transformPoint(new DOMPoint(x, y)); return [q.x, q.y]; });
    const choca = cajas.some((c) => !separadas(c, caja));
    r.classList.toggle("omitido", choca);
    if (!choca) cajas.push(caja);
  });
}
function separadas(A, B) {   // separación de polígonos convexos (ejes de cada lado)
  for (const P of [A, B]) for (let i = 0; i < 4; i++) {
    const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % 4], nx = y1 - y2, ny = x2 - x1;
    const pa = A.map(([x, y]) => x * nx + y * ny), pb = B.map(([x, y]) => x * nx + y * ny);
    if (Math.max(...pa) + 2 < Math.min(...pb) || Math.max(...pb) + 2 < Math.min(...pa)) return true;
  }
  return false;
}
function seguirRotulos(ms = CONFIG.tiempos.separar + 400) {   // acompaña la transición de la trama
  const fin = performance.now() + ms;
  if (siguiendoRotulos) return void (siguiendoRotulos = fin);
  siguiendoRotulos = fin;
  const paso = () => { colocarRotulos(); if (performance.now() < siguiendoRotulos) requestAnimationFrame(paso); else siguiendoRotulos = 0; };
  requestAnimationFrame(paso);
}
function rect(u, extra = 0) {
  const G = CONFIG.geometria, [a, b] = u.ext;
  const g = (u.eje === "h" ? G.grosorH : G.grosorV) + extra;
  return u.eje === "h" ? `left:${a}%;width:${b - a}%;top:${u.pos - g / 2}%;height:${g}%`
                       : `top:${a}%;height:${b - a}%;left:${u.pos - g / 2}%;width:${g}%`;
}
function contornoPuntos(azar) {   // contorno irregular del territorio (nivel Sensación, abstracto)
  const p = [];
  for (let i = 0; i <= 10; i++) p.push([i * 10, 2 + azar() * 5]);
  for (let i = 1; i <= 10; i++) p.push([97 + azar() * 3, i * 10]);
  for (let i = 9; i >= 0; i--) p.push([i * 10, 95 + azar() * 4]);
  for (let i = 9; i >= 1; i--) p.push([1 + azar() * 4, i * 10]);
  return p;
}
const trazo = (p) => "M" + p.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(" L") + " Z";
/* Nivel Sensación: línea orgánica con halo. Su oscilación es decorativa y mínima (±0,7 % del plano,
   ciclo de 16 s): no representa datos. Se omite con prefers-reduced-motion. */
function sensacionSVG(azar) {
  const p = contornoPuntos(azar);
  const q = p.map(([x, y], i) => [x + Math.sin(i * 1.7) * .7, y + Math.cos(i * 2.3) * .7]);
  const d0 = trazo(p), d1 = trazo(q);
  const anim = movimientoReducido() ? "" :
    `<animate attributeName="d" values="${d0};${d1};${d0}" dur="16s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>`;
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <path class="halo" d="${d0}">${anim}</path><path class="linea" d="${d0}">${anim}</path></svg>`;
}
function textoPredominio(u) {
  if (!u.predominio.length) return "sin franjas";
  if (u.mixta) return "predominancia mixta " + [u.p1, u.p2].map((c) => CONFIG.categorias[c].corto).join(" y ");
  return "predominancia de tránsito " + CONFIG.categorias[u.p1].corto;
}
function etiquetaZona(t, u) {
  if (t.simulado) return "Franja demostrativa de Buenos Aires, sin datos de campo";
  return `${u.nombre}: ${textoPredominio(u)}, ${u.total} ${plural(u.total, "franja", "franjas")}`;
}

/* Pila de niveles sobre la calle seleccionada (2, 3 o 4 según la evidencia) */
function construirPila(t, u) {
  const estira = $(`#t-${t.id} .estira`);
  const pila = document.createElement("div");
  pila.className = "pila " + u.eje; pila.dataset.u = u.id;
  pila.style.cssText = rect(u, 0);
  const azar = semilla(u.id);
  const orden = ["sensacion", "superficie", "cuerpo", "tono"];
  orden.filter((n) => u.capas.includes(n)).forEach((n, i) => {
    const d = CONFIG.niveles.find((x) => x.id === n);
    const el = document.createElement("div");
    el.className = `nivel nivel-${n} ${u.eje}`; el.dataset.capa = n;
    el.setAttribute("role", "button"); el.tabIndex = 0;
    el.setAttribute("aria-label", `Nivel ${d.num} ${d.nombre} de ${u.nombre}`);
    el.style.setProperty("--retardo", i * 90 + "ms");
    if (n === "tono") { el.style.setProperty("--p1", CONFIG.categorias[u.p1].css); el.style.setProperty("--p2", CONFIG.categorias[u.p2].css); }
    if (n === "cuerpo") el.style.setProperty("--grosor", `calc(var(--W) * ${(0.006 + u.total * 0.0011).toFixed(4)})`);
    if (n === "sensacion") {
      const pts = []; const pasos = 12;
      for (let k = 0; k <= pasos; k++) pts.push([k * 100 / pasos, 50 + (azar() - .5) * 70]);
      const d2 = u.eje === "h" ? pts.map(([x, y]) => `${x} ${y}`) : pts.map(([x, y]) => `${y} ${x}`);
      el.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M${d2.join(" L")}"/></svg>`;
    }
    pila.append(el);
  });
  estira.append(pila);
  requestAnimationFrame(() => requestAnimationFrame(() => pila.classList.add("abierta")));
  return pila;
}

/* =========================================================================
   6. HTML 2 · ESTADO, TRANSICIONES Y NAVEGACIÓN
   Estados persistentes (historial de la flecha azul):
     superpuestas → separadas → comparar (tono) → capas (nivel)
                             → individual → datos → calle (unidad, nivel)
   Estados efímeros (no entran al historial): tonoPrevio, nivelPrevio, unidadPrevia, explotado.
   ========================================================================= */
const VISTAS_TONO = ["comparar", "capas"];
const VISTAS_INDIVIDUAL = ["individual", "datos", "calle"];
let S = { vista: "superpuestas", territorio: null, tono: null, unidad: null, nivel: null };
const E = { tonoPrevio: null, nivelPrevio: null, unidadPrevia: null, explotado: false };
let temporizadorCapas = null, temporizadorSalida = null;

/* Normaliza para impedir combinaciones incompatibles */
function normalizar(s) {
  const n = { ...s };
  if (!VISTAS_INDIVIDUAL.includes(n.vista)) { n.territorio = null; n.unidad = null; }
  if (!VISTAS_TONO.includes(n.vista)) n.tono = null;
  if (n.vista === "capas" && !n.tono) n.vista = "comparar";
  if (n.vista !== "calle") n.unidad = null;
  if (n.vista === "calle" && !n.unidad) n.vista = "datos";
  if (!["capas", "calle"].includes(n.vista)) n.nivel = null;
  if (n.vista === "calle" && n.nivel) {
    const u = TER[n.territorio].porId[n.unidad];
    if (!u.capas.includes(n.nivel)) n.nivel = null;
  }
  return n;
}
function ir(cambios) {
  clearTimeout(temporizadorCapas);
  const antes = S;
  S = normalizar({ ...S, ...cambios });
  if (S.vista !== antes.vista) { E.tonoPrevio = null; E.nivelPrevio = null; E.unidadPrevia = null; E.explotado = false; }
  if (S.unidad !== antes.unidad) E.nivelPrevio = null;
  render(antes);
}
/* Flecha azul: estado inmediatamente anterior */
function atras() {
  if (S.nivel) return ir({ nivel: null });
  switch (S.vista) {
    case "capas": return ir({ vista: "comparar" });                 // conserva el tono fijado
    case "comparar": return S.tono ? ir({ tono: null }) : ir({ vista: "separadas" });
    case "calle": return ir({ vista: "datos" });
    case "datos": return ir({ vista: "individual" });
    case "individual": return ir({ vista: "separadas" });
    case "separadas": return ir({ vista: "superpuestas" });
    default:
      document.body.classList.add("saliendo");
      setTimeout(() => (location.href = "index.html#instrumentos"), movimientoReducido() ? 0 : 380);
  }
}
/* Flecha lila: directamente a la selección de territorios */
const aSeleccion = () => ir({ vista: "separadas" });

function filtroVisible() {
  if (S.vista === "comparar") return E.tonoPrevio || S.tono;
  if (S.vista === "capas") return S.tono;
  return null;
}
function nivelVisible() { return ["capas", "calle"].includes(S.vista) ? E.nivelPrevio || S.nivel : null; }

function render(antes = {}) {
  const b = document.body;
  b.dataset.vista = S.vista;
  const filtro = filtroVisible();
  if (filtro) b.dataset.filtro = filtro; else delete b.dataset.filtro;
  const nv = nivelVisible();
  if (nv) b.dataset.nivel = nv; else delete b.dataset.nivel;
  b.toggleAttribute("data-nivel-fijo", !!S.nivel);
  b.toggleAttribute("data-explotado", E.explotado && S.vista === "individual");

  // Territorio en foco (vistas individuales)
  ["bp", "ba"].forEach((k) => $("#t-" + k).classList.toggle("foco", S.territorio === k));

  // Franjas dentro / fuera del tono (ambos territorios a la vez)
  ["bp", "ba"].forEach((k) => {
    const t = TER[k];
    $$(`#t-${k} .franja`).forEach((f) => {
      const u = t.porId[f.dataset.u];
      f.classList.toggle("en-tono", !!filtro && u.predominio.includes(filtro));
      f.classList.toggle("activa", S.vista === "datos" && S.territorio === k && E.unidadPrevia === u.id);
    });
  });
  b.toggleAttribute("data-hay-activa", S.vista === "datos" && !!E.unidadPrevia);
  $$(".tono-btn").forEach((x) => {
    x.setAttribute("aria-pressed", String(S.tono === x.dataset.tono));
    x.classList.toggle("en-tono", filtro === x.dataset.tono);
  });

  // Elementos enfocables según el estado (teclado)
  const enCapas = S.vista === "capas";
  $$(".plano").forEach((p) => (p.tabIndex = enCapas ? 0 : -1));
  $$(".zona").forEach((z) => (z.tabIndex = ["datos", "calle"].includes(S.vista) && z.closest(".territorio").classList.contains("foco") ? 0 : -1));
  $$(".toque").forEach((z) => (z.tabIndex = S.vista === "individual" && z.closest(".territorio").classList.contains("foco") ? 0 : -1));

  $$(".plano-sensacion svg").forEach((svg) => (S.vista === "capas" ? svg.unpauseAnimations?.() : svg.pauseAnimations?.()));
  // Pila de la calle seleccionada y rótulos de orientación
  actualizarPila(antes);
  if (antes.vista !== S.vista || antes.territorio !== S.territorio) seguirRotulos();

  // Textos de la vista individual
  if (S.territorio) {
    const t = TER[S.territorio];
    $("#titulo-nombre").textContent = t.nombre;
    $("#titulo-lugar").textContent = t.lugar;
    $("#titulo-sim").hidden = !t.simulado;
    const tactil = matchMedia("(hover: none)").matches;
    $("#indicacion-ind").textContent = S.vista === "individual"
      ? (tactil ? "Toca la trama para ver el desglose de capas" : "Pasa el cursor sobre las franjas para ver desglose de capas")
      : S.vista === "datos" ? "Selecciona una franja para desplegar sus niveles de datos"
      : "Selecciona un nivel para desplegar sus respectivos datos";
  }
  // Flechas
  $("#flecha-lila").hidden = !["capas", "calle"].includes(S.vista);
  $("#flecha-azul").setAttribute("aria-label", S.vista === "superpuestas" ? "Volver al estudio (HTML 1)" : "Volver al estado anterior");

  // Paneles
  $("#panel-comp").innerHTML = S.vista === "capas" && S.nivel ? panelComparativo(S.nivel, S.tono) : "";
  const pi = $("#panel-ind");
  const nuevoPanel = S.vista === "calle" && S.nivel ? panelIndividual(TER[S.territorio], TER[S.territorio].porId[S.unidad], S.nivel) : "";
  if (pi.dataset.clave !== `${S.territorio}|${S.unidad}|${S.nivel}`) { pi.innerHTML = nuevoPanel; pi.scrollTop = 0; pi.dataset.clave = `${S.territorio}|${S.unidad}|${S.nivel}`; }

  anunciar(antes);
}
function actualizarPila(antes) {
  const vieja = $(".pila:not(.saliente)");
  const clave = S.vista === "calle" ? `${S.territorio}|${S.unidad}` : null;
  if (vieja && vieja.dataset.clave !== clave) {
    vieja.classList.add("saliente"); vieja.classList.remove("abierta");
    setTimeout(() => vieja.remove(), CONFIG.tiempos.replegar + 300);
  }
  let pila = $(".pila:not(.saliente)");
  if (clave && !pila) {
    pila = construirPila(TER[S.territorio], TER[S.territorio].porId[S.unidad]);
    pila.dataset.clave = clave;
  }
  if (pila) { const nv = nivelVisible(); if (nv) pila.dataset.nivel = nv; else delete pila.dataset.nivel; }
}
const ANUNCIOS = {
  superpuestas: "Tramas superpuestas de Barrio Puerto y de la simulación de Buenos Aires.",
  separadas: "Territorios separados. Elige visualizar Barrio Puerto, Buenos Aires o comparar territorios.",
  comparar: "Comparación: ambas tramas inclinadas. Elige un tono para filtrar.",
  capas: "Capas desplegadas. Selecciona un nivel: Tono, Cuerpo, Superficie o Sensación.",
  individual: "Trama individual en perspectiva.",
  datos: "Datos recopilados: selecciona una franja.",
  calle: "Niveles de datos desplegados sobre la calle seleccionada."
};
function anunciar(antes) {
  if (antes.vista === S.vista && antes.nivel === S.nivel && antes.unidad === S.unidad && antes.tono === S.tono) return;
  let t = ANUNCIOS[S.vista];
  if (S.tono) t += ` Tono: ${CONFIG.categorias[S.tono].nombre}.`;
  if (S.unidad) t += TER[S.territorio].simulado ? " Franja demostrativa." : ` Calle: ${TER[S.territorio].porId[S.unidad].nombre}.`;
  if (S.nivel) t += ` Nivel: ${CONFIG.niveles.find((n) => n.id === S.nivel).nombre}.`;
  $("#estado-anuncio").textContent = t;
}

/* Previsualización de tono (hover/foco) y fijación (clic) */
function previsualizarTono(t) {
  if (S.vista !== "comparar") return;
  E.tonoPrevio = t; render(S);
}
function fijarTono(t) {
  if (!VISTAS_TONO.includes(S.vista)) return;
  E.tonoPrevio = null;
  ir({ vista: "comparar", tono: t });
  // Tras el filtrado cromático, las capas se despliegan solas (transformación continua)
  temporizadorCapas = setTimeout(() => { if (S.vista === "comparar" && S.tono === t) ir({ vista: "capas" }); },
    movimientoReducido() ? 250 : CONFIG.tiempos.autoCapas);
}
function previsualizarNivel(n) { if (["capas", "calle"].includes(S.vista)) { E.nivelPrevio = n; render(S); } }

function enlazarEventos() {
  $("#separar").addEventListener("click", () => ir({ vista: "separadas" }));
  $("#ver-bp").addEventListener("click", () => ir({ vista: "individual", territorio: "bp" }));
  $("#ver-ba").addEventListener("click", () => ir({ vista: "individual", territorio: "ba" }));
  $("#comparar").addEventListener("click", () => ir({ vista: "comparar" }));
  $("#ver-datos").addEventListener("click", () => ir({ vista: "datos" }));
  $("#flecha-azul").addEventListener("click", atras);
  $("#flecha-lila").addEventListener("click", aSeleccion);

  // Tonos: hover y foco previsualizan; clic o Enter fijan
  $$(".tono-btn").forEach((btn) => {
    const t = btn.dataset.tono;
    btn.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") previsualizarTono(t); });
    btn.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") previsualizarTono(null); });
    btn.addEventListener("focus", () => previsualizarTono(t));
    btn.addEventListener("blur", () => previsualizarTono(null));
    btn.addEventListener("click", () => fijarTono(t));
  });

  const escena = $("#escena");
  // Niveles (planos comparativos y pila individual): mismo comportamiento
  const nivelDe = (e) => e.target.closest?.("[data-capa]");
  escena.addEventListener("pointerover", (e) => { const n = nivelDe(e); if (n && e.pointerType === "mouse") previsualizarNivel(n.dataset.capa); });
  escena.addEventListener("pointerout", (e) => {
    const n = nivelDe(e); if (!n || e.pointerType !== "mouse") return;
    const destino = e.relatedTarget?.closest?.("[data-capa]");
    if (!destino) previsualizarNivel(null);
  });
  escena.addEventListener("focusin", (e) => {
    const n = nivelDe(e); if (n) previsualizarNivel(n.dataset.capa);
    const z = e.target.closest?.(".zona"); if (z && S.vista === "datos") resaltar(z.dataset.u);
    if (e.target.classList?.contains("toque")) explotar(true);
  });
  escena.addEventListener("focusout", (e) => {
    if (nivelDe(e)) previsualizarNivel(null);
    if (e.target.closest?.(".zona") && S.vista === "datos" && !e.relatedTarget?.closest?.(".zona")) resaltar(null);
    if (e.target.classList?.contains("toque")) explotar(false);
  });
  escena.addEventListener("click", (e) => {
    const n = nivelDe(e);
    if (n && ["capas", "calle"].includes(S.vista)) { E.nivelPrevio = null; return ir({ nivel: n.dataset.capa }); }
    const z = e.target.closest(".zona");
    if (z && ["datos", "calle"].includes(S.vista)) {
      // se selecciona la franja que el usuario ve resaltada (en un cruce, la que venía recorriendo)
      const bajo = e.clientX || e.clientY ? zonasEn(e.clientX, e.clientY) : [];
      const u = S.vista === "datos" && E.unidadPrevia && bajo.includes(E.unidadPrevia) ? E.unidadPrevia : z.dataset.u;
      return ir({ vista: "calle", unidad: u, nivel: S.nivel });
    }
    if (e.target.classList.contains("toque") && e.pointerType !== "mouse") explotar(!E.explotado);
  });
  escena.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("[role=button]")) { e.preventDefault(); e.target.click(); }
  });

  // Recorrido continuo de las franjas (modo datos): se lee qué franjas hay bajo el cursor en cada
  // cuadro; la franja que se venía recorriendo tiene prioridad en los cruces, y al pasar por un hueco
  // el resaltado espera un instante antes de apagarse. Así no hay saltos ni parpadeos.
  let cuadro = 0, ultimo = null;
  escena.addEventListener("pointermove", (e) => {
    if (S.vista !== "datos" || e.pointerType !== "mouse") return;
    ultimo = [e.clientX, e.clientY];
    if (cuadro) return;
    cuadro = requestAnimationFrame(() => {
      cuadro = 0;
      const bajo = zonasEn(...ultimo);
      if (!bajo.length) return programarApagado();
      clearTimeout(temporizadorResalte);
      resaltar(bajo.includes(E.unidadPrevia) ? E.unidadPrevia : bajo[0]);
    });
  });
  escena.addEventListener("pointerleave", () => { if (S.vista === "datos") programarApagado(); });

  // Desglose por tandas (vista individual): zona estable + retardo de salida, sin parpadeo
  $$(".territorio").forEach((ter) => {
    ter.addEventListener("pointerover", (e) => {
      if (S.vista !== "individual" || e.pointerType !== "mouse" || !e.target.classList.contains("toque")) return;
      explotar(true);
    });
    ter.addEventListener("pointerout", (e) => {
      if (S.vista !== "individual" || e.pointerType !== "mouse") return;
      if (e.relatedTarget?.classList?.contains("toque")) return;
      explotar(false);
    });
  });

  addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); atras(); }
  });
  addEventListener("pageshow", () => document.body.classList.remove("saliendo"));
  addEventListener("resize", () => colocarRotulos());
}
/* Zonas bajo un punto de la pantalla (solo del territorio en foco), de arriba hacia abajo */
function zonasEn(x, y) {
  return document.elementsFromPoint(x, y).filter((el) => el.classList.contains("zona") && el.closest(".territorio.foco")).map((el) => el.dataset.u);
}
let temporizadorResalte = null;
function programarApagado() {
  clearTimeout(temporizadorResalte);
  temporizadorResalte = setTimeout(() => resaltar(null), CONFIG.tiempos.salidaResalte);
}
/* Resaltado de una unidad: solo cambia las franjas implicadas (no re-renderiza la escena) */
function resaltar(id) {
  if (E.unidadPrevia === id || S.vista !== "datos") return;
  const t = TER[S.territorio];
  (t.franjasPorUnidad[E.unidadPrevia] || []).forEach((f) => f.classList.remove("activa"));
  E.unidadPrevia = id;
  (t.franjasPorUnidad[id] || []).forEach((f) => f.classList.add("activa"));
  document.body.toggleAttribute("data-hay-activa", !!id);
}
function explotar(si) {
  clearTimeout(temporizadorSalida);
  if (si) { if (!E.explotado) { E.explotado = true; render(S); } return; }
  temporizadorSalida = setTimeout(() => { if (E.explotado) { E.explotado = false; render(S); } }, CONFIG.tiempos.salidaHover);
}

/* =========================================================================
   7. HTML 2 · PANELES DE DATOS
   Regla: el panel solo muestra cifras del subconjunto consultado (tono o calle) y nunca
   mezcla unidades: FRANJAS (módulo), FICHAS (observación) y PERSONAS (encuestas).
   ========================================================================= */
const PENDIENTE = `<p class="pendiente">Datos pendientes de recopilación<small>Buenos Aires se muestra como simulación visual: su geometría solo demuestra el funcionamiento de la interfaz y no contiene resultados de campo.</small></p>`;
const nombreSup = (c) => DATOS.superficie_categorias[c];
const evidenciasDe = (ids) => DATOS.evidencias.filter((e) => e.unidades.some((u) => ids.includes(u)));
const esEncuesta = (e) => e.instrumento.startsWith("Encuesta");

function agregadoSuperficie(ids) {
  const fichas = {}, personas = {};
  evidenciasDe(ids).filter((e) => !esEncuesta(e)).forEach((e) => e.superficie.forEach((c) => (fichas[c] = fichas[c] || new Set()).add(e.dup)));
  const vs = DATOS.encuestas.vinculos.filter((v) => ids.includes(v.unidad));
  const todas = new Set(vs.map((v) => v.persona));
  vs.forEach((v) => v.superficie.forEach((c) => (personas[c] = personas[c] || new Set()).add(v.persona)));
  const totalFichas = new Set(evidenciasDe(ids).filter((e) => !esEncuesta(e)).map((e) => e.dup)).size;
  return { fichas, personas, N: todas.size, totalFichas };
}
function agregadoSensacion(ids) {
  const cuenta = {};
  const ev = evidenciasDe(ids).filter((e) => e.sensacion.length);
  ev.forEach((e) => e.sensacion.forEach((s) => (cuenta[s] = cuenta[s] || new Set()).add(e.dup)));
  const palabras = Object.entries(cuenta).sort((a, b) => b[1].size - a[1].size || a[0].localeCompare(b[0]));
  return { palabras, ev };
}
const mayus = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function panelComparativo(nivel, tono) {
  const d = CONFIG.niveles.find((n) => n.id === nivel);
  const cat = CONFIG.categorias[tono];
  const ids = TER.bp.unidades.filter((u) => u.predominio.includes(tono)).map((u) => u.id);
  let bp = "";
  if (nivel === "tono") {
    const mix = TER.bp.unidades.filter((u) => ids.includes(u.id) && u.mixta);
    bp = `<p class="cifra">${ids.length} de ${TER.bp.unidades.length}</p>
      <p class="desc">Calles o sectores presentan predominancia de ${cat.nombre.toLowerCase()}.</p>
      <p class="nota">${mix.length ? `${mix.length} ${plural(mix.length, "de ellos presenta", "de ellos presentan")} predominancia mixta (${mix.map((u) => u.nombre).join(", ")}).` : "Ninguno presenta predominancia mixta."}</p>`;
  } else if (nivel === "cuerpo") {
    const n = DATOS.totales[cat.excel], tot = DATOS.totales.general;
    bp = `<p class="cifra">${n} de ${tot}</p><div class="barra-prop" role="img" aria-label="${n} de ${tot} franjas"><i style="width:${(n / tot * 100).toFixed(1)}%;background:${cat.css}"></i></div>
      <p class="desc">Franjas registradas en BP corresponden a ${cat.nombre.toLowerCase()}.</p>
      <p class="nota">Una franja no equivale a una persona.</p>`;
  } else if (nivel === "superficie") {
    const a = agregadoSuperficie(ids);
    const cats = Object.keys(DATOS.superficie_categorias)
      .map((c) => [c, a.fichas[c]?.size || 0, a.personas[c]?.size || 0])
      .filter(([, f, p]) => f || p).sort((x, y) => y[1] - x[1] || y[2] - x[2]).slice(0, 2);
    bp = cats.length ? `<div class="cond-lista">${cats.map(([c, f, p]) => `<div class="cond">${icono(c)}<p><b>${nombreSup(c)}</b>
        ${f} de ${a.totalFichas} ${plural(a.totalFichas, "ficha", "fichas")} de observación${a.N && p ? ` · ${p} de ${a.N} personas encuestadas` : ""}</p></div>`).join("")}</div>
      <p class="nota">Registros localizados en calles con predominancia de ${cat.nombre.toLowerCase()}. Fichas y personas se cuentan por separado.</p>`
      : `<p class="pendiente">Sin registros localizados<small>No hay fichas ni encuestas vinculables a calles con predominancia de ${cat.nombre.toLowerCase()}.</small></p>`;
  } else {
    const s = agregadoSensacion(ids);
    const citas = s.ev.filter((e) => e.texto.startsWith("«")).slice(0, 2);
    // Sin «top 3» arbitrario: en grande las repetidas (con frecuencia); debajo, las mencionadas una vez
    const rep = s.palabras.filter(([, v]) => v.size > 1), unica = s.palabras.filter(([, v]) => v.size === 1).map(([p]) => p);
    const grandes = (rep.length ? rep : s.palabras.slice(0, 3)).slice(0, 4);
    const resto = unica.filter((p) => !grandes.some(([g]) => g === p));
    bp = s.palabras.length ? `<p class="palabras">${grandes.map(([p, v]) => `${esc(mayus(p))}${v.size > 1 ? ` <small>(${v.size})</small>` : ""}`).join(" · ")}</p>
      ${resto.length ? `<p class="nota">Una vez: ${esc(resto.slice(0, 7).join(", "))}${resto.length > 7 ? ` y ${resto.length - 7} más` : ""}.</p>` : ""}
      <p class="citas">${citas.map((e) => esc(e.texto)).join(" ")}</p>
      <p class="nota">${s.ev.length} ${plural(s.ev.length, "registro vinculado", "registros vinculados")} explícitamente a calles con predominancia de ${cat.nombre.toLowerCase()}; (n) = registros.</p>`
      : `<p class="pendiente">Sin experiencias localizadas<small>Ningún registro vincula experiencias a calles con predominancia de ${cat.nombre.toLowerCase()}.</small></p>`;
  }
  return `<section><span class="etq etq-${nivel}">${d.num} ${d.nombre}</span><h2>${nivel === "tono" ? esc(cat.nombre) : esc(d.comp)}</h2>
      ${nivel !== "tono" ? `<p class="nota">${esc(cat.nombre)}</p>` : ""}</section>
    <section aria-label="Barrio Puerto"><span class="ter">BP</span>${bp}</section>
    <section aria-label="Buenos Aires"><span class="ter">BA</span>${PENDIENTE}</section>`;
}

const INSTRUMENTO_CORTO = {
  "Ficha de observación: recorrido de un usuario": "Ficha de recorrido",
  "Ficha de observación: condiciones físicas y sensoriales": "Ficha de condiciones físicas y sensoriales",
  "Ficha antigua: dimensión física": "Ficha antigua (dimensión física)",
  "Ficha antigua: dimensión sensorial": "Ficha antigua (dimensión sensorial)",
  "Encuesta de percepción": "Encuesta"
};
function fuenteDe(e) {
  const partes = [INSTRUMENTO_CORTO[e.instrumento] || e.instrumento, e.fecha && e.fecha.split("-").reverse().join("-"), e.alcance + (e.lugar ? `: ${e.lugar}` : ""), e.naturaleza, e.id];
  return partes.filter(Boolean).map(esc).join(" · ");
}
function panelIndividual(t, u, nivel) {
  const d = CONFIG.niveles.find((n) => n.id === nivel);
  let h = `<span class="etq etq-${nivel}">${d.num} ${d.nombre}</span><h2>${esc(d.ind)}</h2>`;
  if (t.simulado) {
    return h + `<p class="destacado">Franja demostrativa</p>${PENDIENTE}`;
  }
  if (nivel === "tono") {
    const titulo = u.mixta ? `Coincidencia ${CONFIG.categorias[u.p1].corto}-${CONFIG.categorias[u.p2].corto}`
                           : `Predominio de ${CONFIG.categorias[u.p1].nombre.toLowerCase()}`;
    h += `<p class="destacado">${titulo}</p>
      <div class="franja-mixta" role="img" aria-label="${titulo}">${(u.mixta ? [u.p1, u.p2] : [u.p1]).map((c) => `<i style="background:${CONFIG.categorias[c].css}"></i>`).join("")}</div>
      <p>El tono resume la/las categoría/s de dificultad con mayor frecuencia.</p>
      <p class="bloque"><small>${esc(u.nombre)}: ${u.total} franjas del módulo.${u.mixta ? " Las categorías empatadas conservan sus dos colores." : ""}</small></p>
      <ul class="leyenda-panel">${CONFIG.ordenTonos.map((c) => `<li><span class="muestra" style="background:${CONFIG.categorias[c].css}"></span>${CONFIG.categorias[c].nombre}</li>`).join("")}</ul>`;
  } else if (nivel === "cuerpo") {
    h += `<p class="destacado">${u.total} franjas registradas</p>` +
      CONFIG.ordenTonos.map((c) => `<div class="fila-barra" style="--color:${CONFIG.categorias[c].css}"><div><span>${CONFIG.categorias[c].nombre}</span><span>${u.conteo[c]} de ${u.total}</span></div>
        <div class="barra-prop"><i style="width:${(u.conteo[c] / u.total * 100).toFixed(1)}%"></i></div></div>`).join("") +
      `<p class="bloque"><small>Cada franja es una valoración ubicada sobre el módulo durante ${u.tandas.length} ${plural(u.tandas.length, "tanda", "tandas")} de registro. Las franjas no equivalen a personas.</small></p>`;
  } else if (nivel === "superficie") {
    const a = agregadoSuperficie([u.id]);
    const ev = evidenciasDe([u.id]).filter((e) => e.superficie.length);
    h += Object.entries(DATOS.superficie_categorias).map(([c, nombre]) => {
      const f = a.fichas[c]?.size || 0, p = a.personas[c]?.size || 0;
      const lineas = [];
      if (f) lineas.push(`<span>${f} ${plural(f, "ficha", "fichas")} de observación</span>`);
      if (p) lineas.push(`<span>${p} de ${a.N} personas encuestadas</span>`);
      return `<div class="cond-ind">${icono(c)}<p><b>${nombre}</b>${lineas.length ? lineas.join("") : '<span class="no">Sin registros vinculados</span>'}</p></div>`;
    }).join("") +
      `<details class="bloque"><summary>Registros vinculados (${ev.length})</summary>${ev.map((e) => `<p class="evidencia">${esc(e.texto)}<span class="fuente">${fuenteDe(e)}</span></p>`).join("")}</details>
      <p class="contexto">Fichas: registros de observación que localizan la condición en esta calle. ${a.N ? `Personas: de ${a.N} ${plural(a.N, "persona encuestada vinculada", "personas encuestadas vinculadas")} a esta calle (la ${plural(a.N, "indicó", "indicaron")} como su único lugar de mayor dificultad o la ${plural(a.N, "nombró", "nombraron")} explícitamente), cuántas consideraron ese aspecto influyente en la dificultad de tránsito.` : "Ninguna encuesta se vincula de forma verificable a esta calle."} Fichas y personas no se suman.</p>`;
  } else {
    const ev = evidenciasDe([u.id]).filter((e) => e.sensacion.length);
    h += ev.map((e) => `<div class="experiencia">${icono(e.naturaleza.startsWith("declar") ? "persona" : "ojo")}<p><strong>${esc(e.sensacion.map(mayus).join(" · "))}</strong> — ${esc(e.texto)}<span class="fuente">${fuenteDe(e)}</span></p></div>`).join("");
    const top = Object.entries(DATOS.encuestas.emociones_territorio).slice(0, 5).map(([k, v]) => `${k} (${v})`).join(", ");
    h += `<p class="contexto"><b>Contexto del territorio, no atribuido a esta calle:</b> en ${DATOS.encuestas.personas_60_o_mas} encuestas a personas de 60 años o más, las emociones más mencionadas fueron ${top}.</p>`;
  }
  return h;
}

/* =========================================================================
   8. ARRANQUE
   ========================================================================= */
async function iniciarVisualizacion() {
  aplicarTiempos();
  enlazarEventos();
  try {
    DATOS = await cargarJSON("datos-publicos", "TRAMAS_DATOS");
    const sim = await cargarJSON("simulacion-buenos-aires", "TRAMAS_SIMULACION");
    if (!sim.no_es_dato_empirico) throw new Error("La simulación debe estar rotulada como no empírica.");
    prepararTerritorio(TER.bp, DATOS.unidades, DATOS.franjas);
    prepararTerritorio(TER.ba, sim.unidades, sim.franjas);
  } catch (err) {
    $("#estado-anuncio").classList.remove("solo-lector");
    $("#estado-anuncio").className = "indicacion";
    $("#estado-anuncio").style.cssText = "position:absolute;left:2rem;top:2rem;max-width:40rem";
    $("#estado-anuncio").textContent = "No se pudieron cargar los datos. Abre el proyecto con un servidor local (por ejemplo, Live Server en Visual Studio Code).";
    console.error(err);
    return;
  }
  construirTrama(TER.bp);
  construirTrama(TER.ba);
  render();
  window.TRAMAS = { get estado() { return { ...S, ...E }; }, ir, atras, aSeleccion, TER, CONFIG };   // ayuda para pruebas
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.body.dataset.pagina === "estudio") iniciarEstudio();
  else iniciarVisualizacion();
});
