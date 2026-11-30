"use strict";
/* =========================================================================
   TRAMAS DEL TRÁNSITO · script único para index.html y visualizacion.html (V12)
   Clase 7: JavaScript externo; variables, funciones, objetos, querySelector,
   manejo del DOM y eventos (addEventListener).
   Organización:
     1. Configuración central (colores, tiempos, niveles, geometría)
     2. Utilidades
     3. HTML 1: cinco láminas, portada estática y flechas moradas
     4. HTML 2: carga de datos (Barrio Puerto y entorno de Plaza Lavalle, ambos empíricos)
     5. HTML 2: construcción de las tramas (un mismo componente para ambos territorios)
     6. HTML 2: estado, transiciones y navegación (flecha única + título)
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
    { id: "tono",       num: "01", nombre: "Tono",       comp: "Tránsito",                 ind: "Tonalidad predominante" },
    { id: "cuerpo",     num: "02", nombre: "Cuerpo",     comp: "Volumen de franjas",       ind: "Volumen de franjas" },
    { id: "superficie", num: "03", nombre: "Superficie", comp: "Condiciones del entorno",  ind: "Condiciones del entorno" },
    { id: "sensacion",  num: "04", nombre: "Sensación",  comp: "Experiencias mencionadas", ind: "Experiencias mencionadas" }
  ],
  // Tiempos en ms (se copian a variables CSS)
  // desplegar / plegar: apertura progresiva por tandas en la vista individual (más lenta que el resto)
  // desplegar / plegar: duración de cada capa; retardoTanda / retardoPliegue: escalonado entre capas.
  // Secuencia completa de apertura ≈ 13 × 115 + 100 + 820 ≈ 2,4 s; cierre ≈ 13 × 55 + 40 + 600 ≈ 1,4 s.
  tiempos: { separar: 1500, inclinar: 1000, elevar: 680, replegar: 560, franja: 650, panel: 340,
             desplegar: 820, plegar: 600, autoCapas: 1150, salidaHover: 380, salidaResalte: 180,
             retardoTanda: 115, retardoPliegue: 55, retardoFrente: 1, resalte: 300,
             // V10 · desglose por TANDA (vista individual, antes de «Ver datos recopilados»): todas las franjas
             // de una tanda suben juntas; T01 → T02 → … → T14 con 320 ms entre inicios; cada tanda tarda
             // 900–1 000 ms. Apertura completa ≈ 13 × 320 + 1 000 ≈ 5,2 s. Cierre en orden inverso, 170 ms
             // entre tandas, solo para las tandas que alcanzaron a subir.
             desglose: { capa: 320, sube: 900, subePorCapa: 8, capaCierre: 170, baja: 720,
                         margenSuperior: .1, saltoMin: .016, saltoMax: .07 } },   // V12: mínimo menor para respetar el título
  geometria: {
    saltoTanda: .032,          // despliegue por tandas: separación entre capas (fracción del ancho W)
    // V8: sin desplazamientos por franja. Todas las franjas de una calle coinciden exactamente con su eje.
    // CUERPO · regla cuantitativa (ver README):
    //   comparación: grosor de la placa verde = 0,07·W × (franjas del territorio / máximo de ambos territorios)
    //   individual:  grosor de la capa         = 0,055·W × (franjas de la unidad / máximo de todas las unidades)
    cuerpoComp: .07, cuerpoInd: .055
  },
  // V11 · Trama total (solo vistas introductorias; ver variacionTrama). Valores de síntesis gráfica.
  // Construcción al entrar: las franjas aparecen por tanda (T01 → T14), 120 ms entre tandas.
  trama: { carriles: [-26, 0, 26], opacidad: [.42, .52], pasoTanda: 120, azarTanda: 0, crecer: 760, interfaz: 1500,
    // V13 · Composición de las vistas introductorias (valores en % del territorio a lo largo del eje).
    // Superpuesta (lámina 7): franjas que sobresalen a los lados y extremos desalineados.
    // Solo un 40 % de los grupos atraviesa toda la cuadrícula (antes, todos): el centro se despeja.
    superpuesta: { desalineada: .28, sobresale: .34, parcial: .26, extremos: [-7, -3, 0, 4, 9, 15], saliente: [9, 15, 24],
                   largoPieza: [.3, .42, .56], largoParcial: [.28, .38, .5], margen: [0, .05], minimo: .2 },
    // Separada (lámina 8): la misma idea, más sutil y sin salir del recuadro de cada territorio.
    separada:    { desalineada: .38, sobresale: .2, parcial: .18, extremos: [-6, -3, 0, 2, 5], saliente: [4, 7],
                   largoPieza: [.5, .66], largoParcial: [.46, .62], margen: [0, .04], minimo: .3 },
    // Límites (en % del territorio) medidos a 1920 × 1080 sobre la interfaz de la lámina 7: barra superior
    // (las verticales suben hasta −3 %), recuadro y botón a la derecha (horizontales hasta 101,5 %), flecha
    // abajo a la izquierda (las horizontales bajo 88 % no salen por la izquierda; margen para pantallas de
    // 720 px de alto, donde la flecha es proporcionalmente mayor). En «separadas» (lámina 8) las
    // franjas pueden salir por el lado EXTERIOR de cada territorio (Barrio Puerto a la izquierda, Buenos
    // Aires a la derecha), pero no por el lado interior: entre ambos queda siempre un espacio libre
    // (≥ 2,4 vw a 1920 px, también con la ampliación del hover).
    limites: { sup: { h: [-9, 101.5], v: [-3, 102], hFlecha: [2, 101.5], yFlecha: 88 },
               sep: { bp: { h: [-8, 99], v: [-4, 101] }, ba: { h: [1, 108], v: [-4, 101] } } } },
  // V11 · Previsualización de niveles: margen antes de volver a la leyenda o a la selección al retirar el
  // cursor (evita parpadeos al pasar por el espacio entre dos niveles de la pila).
  graciaNivel: 220,
  // V11 · Ampliación al pasar sobre una trama en la selección de territorios
  zoomSeleccion: 1.055,
  // Rótulos de orientación (solo representación visual: no son unidades de datos ni controles).
  // [texto, eje, posición del eje (%), punto a lo largo de la franja (%)].
  // Regla común: horizontales cerca de su inicio izquierdo; verticales sobre su tramo central.
  rotulos: {
    bp: [["Prat", "h", 14.5, 9], ["Sotomayor", "h", 14.5, 27], ["Serrano", "h", 14.5, 69],
         // V10: Cochrane, Blanco y Errázuriz centrados a lo largo de su franja (antes, 27 %)
         ["Cochrane", "h", 38, 50], ["Blanco", "h", 66, 50], ["Errázuriz", "h", 90, 50],
         // verticales: hacia el centro del tramo entre Cochrane y Blanco (antes, en el extremo delantero)
         ["Sotomayor 1", "v", 16.5, 49], ["Sotomayor 2", "v", 35.7, 49], ["Alm. Muñoz", "v", 54.4, 49],
         ["Alm. Goñi", "v", 65, 49], ["Alm. Pérez", "v", 74, 49], ["Clave", "v", 83.8, 49], ["Echaurren", "v", 92, 49]],
    ba: null   // se generan desde las unidades con «etiqueta» (calles con nombre, no intertramos)
  }
};

/* ---------- 2. UTILIDADES ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
/* V11 · Movimiento reducido. Se respeta siempre la preferencia del sistema (en Windows: Configuración →
   Accesibilidad → Efectos visuales → «Efectos de animación»). Solo para VERIFICAR el proyecto, la
   dirección puede llevar ?movimiento=completo (muestra las animaciones aunque el sistema pida reducirlas)
   o ?movimiento=reducido (simula la preferencia). La elección dura la pestaña (sessionStorage) y se
   refleja como clase en <html>; nunca se activa por sí sola. */
const MOVIMIENTO = (() => {
  // también como ancla (#movimiento-completo, #movimiento-reducido, #movimiento-sistema), útil cuando
  // la dirección no admite parámetros (por ejemplo, una vista previa alojada)
  const ancla = /^#movimiento-(completo|reducido|sistema)$/.exec(location.hash);
  let m = ancla ? ancla[1] : new URLSearchParams(location.search).get("movimiento");
  try {
    if (m === "completo" || m === "reducido") sessionStorage.setItem("tramas-movimiento", m);
    else if (m === "sistema") { sessionStorage.removeItem("tramas-movimiento"); m = null; }
    else m = sessionStorage.getItem("tramas-movimiento");
  } catch (e) { /* almacenamiento no disponible: solo vale la dirección actual */ }
  if (m === "completo") document.documentElement.classList.add("movimiento-completo");
  if (m === "reducido") document.documentElement.classList.add("movimiento-reducido");
  return m;
})();
const movimientoReducido = () => MOVIMIENTO === "reducido" ||
  (MOVIMIENTO !== "completo" && matchMedia("(prefers-reduced-motion: reduce)").matches);
/* Puntero con hover real: ratón o lápiz (en equipos Windows con pantalla táctil o lápiz, pointerType
   puede ser «pen»; antes solo se aceptaba «mouse» y esas previsualizaciones no se activaban). */
const conPuntero = (e) => e.pointerType !== "touch";
const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const plural = (n, uno, varios) => (n === 1 ? uno : varios);
const num = (x, d = 2) => Number(x).toLocaleString("es-CL", { minimumFractionDigits: d, maximumFractionDigits: d });
function aplicarTiempos() {
  const r = document.documentElement.style;
  ["separar", "inclinar", "elevar", "replegar", "franja", "panel", "resalte", "desplegar", "plegar"].forEach((k) => r.setProperty(`--t-${k}`, CONFIG.tiempos[k] + "ms"));
  r.setProperty("--zoom-sel", CONFIG.zoomSeleccion);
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

/* Suavizado de Chaikin: redondea los vértices de una polilínea sin perder su ritmo (zigzag ordenado) */
function chaikin(p, vueltas = 2, cerrado = false) {
  let q = p;
  for (let v = 0; v < vueltas; v++) {
    const r = cerrado ? [] : [q[0]];
    const n = cerrado ? q.length : q.length - 1;
    for (let i = 0; i < n; i++) {
      const [a, b] = [q[i], q[(i + 1) % q.length]];
      r.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]);
    }
    if (!cerrado) r.push(q[q.length - 1]);
    q = r;
  }
  return q;
}
const trazo = (p, cerrar) => "M" + p.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(" L") + (cerrar ? " Z" : "");

/* =========================================================================
   3. HTML 1 · El estudio (cinco láminas)
   ========================================================================= */
/* Portada: construcción progresiva de la trama (wireframe último, láminas 1–3).
   V12 · La composición final reproduce la lámina 3, medida a 1920 × 1080: siete franjas verticales
   (anchos ≈ 202 px) y cuatro horizontales (≈ 200 px), todas con 80 % de opacidad; los encuentros
   cromáticos surgen de su superposición. Las tres horizontales inferiores sostienen título, subtítulo
   y «Ver estudio». Formato: [eje, posición %, grosor %, inicio %, fin %, tono, opacidad, origen].
   El orden de la lista es el orden de aparición. Es una composición gráfica: no representa datos. */
const PORTADA = {
  franjas: [
    ["v", 0, 10.52, 0, 100, "dificil", .8, "inicio"],
    ["v", 42.08, 10.52, 0, 100, "dificil", .8, "fin"],
    ["h", 27.87, 18.7, 0, 100, "facil", .8, "fin"],       // banda del título
    ["v", 73.96, 10.52, 0, 100, "facil", .8, "inicio"],
    ["v", 16.82, 10.47, 0, 100, "facil", .8, "fin"],
    ["h", 74.9, 18.8, 0, 100, "dificil", .8, "inicio"],   // banda de «Ver estudio»
    ["v", 55.78, 10.52, 0, 100, "medio", .8, "inicio"],
    ["h", 0, 18.24, 0, 100, "medio", .8, "fin"],
    ["v", 29.69, 10.52, 0, 100, "medio", .8, "fin"],
    ["h", 50.83, 18.71, 0, 100, "medio", .8, "inicio"],   // banda del subtítulo
    ["v", 89.01, 10.52, 0, 100, "facil", .8, "fin"]
  ],
  // Tiempos (ms): las franjas empiezan a lo largo de «inicios»; cada una tarda «crecer».
  // La aceleración (<1) hace que la acumulación se densifique hacia el final.
  // Construcción completa ≈ 2 300 + 950 = 3,25 s; breve pausa; textos desde 3,55 s (≈ 4,9 s en total).
  inicios: 2300, crecer: 950, aceleracion: .85, titulo: 3550, subtitulo: 3850, boton: 4150, texto: 750
};
function tejerPortada(el) {
  const P = PORTADA, n = P.franjas.length, frag = document.createDocumentFragment();
  P.franjas.forEach(([eje, pos, g, a, b, tono, op, origen], i) => {
    const f = document.createElement("i");
    f.className = "fp " + eje + " desde-" + origen;
    f.style.cssText = eje === "h" ? `top:${pos}%;height:${g}%;left:${a}%;width:${b - a}%` : `left:${pos}%;width:${g}%;top:${a}%;height:${b - a}%`;
    f.style.setProperty("--color", `var(--${tono})`);
    f.style.setProperty("--op", op);
    f.style.setProperty("--ret", Math.round(P.inicios * Math.pow(i / (n - 1), P.aceleracion)) + "ms");
    frag.append(f);
  });
  el.append(frag);
  const r = el.closest(".portada").style;
  r.setProperty("--crecer", P.crecer + "ms");
  ["titulo", "subtitulo", "boton", "texto"].forEach((k) => r.setProperty("--p-" + k, P[k] + "ms"));
}
/* V12 · Aviso de movimiento reducido (portada). Si el sistema operativo pide reducir el movimiento
   (en Windows: «Efectos de animación» desactivado), la portada lo dice y ofrece ver las animaciones
   en esta pestaña; si ya se activaron, ofrece volver a la preferencia del sistema. */
function avisoMovimiento() {
  const p = $("#aviso-movimiento"), sistema = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!p || !sistema || MOVIMIENTO === "reducido") return;
  const url = (m) => location.pathname + "?movimiento=" + m + "#portada";
  p.innerHTML = MOVIMIENTO === "completo"
    ? `Animaciones activadas en esta pestaña aunque tu sistema pide reducir el movimiento. <a href="${url("sistema")}">Volver a la preferencia del sistema</a>`
    : `Tu sistema pide reducir el movimiento: las animaciones se muestran simplificadas. <a href="${url("completo")}">Ver con animaciones</a>`;
  p.hidden = false;
}
function iniciarEstudio() {
  // Cinco momentos: la lámina «contexto» (¿Cómo y por qué…?) va entre «territorios» e «instrumentos»
  const LAMINAS = ["portada", "pregunta", "territorios", "contexto", "instrumentos"];
  let actual = 0;
  tejerPortada($(".tejido"));
  // La construcción no bloquea: un clic en la portada (o el foco de teclado en «Ver estudio»)
  // completa la composición al instante; «Ver estudio» funciona en cualquier momento.
  const portada = $("#portada");
  const completar = () => portada.classList.add("completa");
  portada.addEventListener("pointerdown", (e) => { if (!e.target.closest("button")) completar(); });
  portada.addEventListener("focusin", completar);
  setTimeout(completar, PORTADA.boton + PORTADA.texto + 200);
  avisoMovimiento();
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
    const destino = e.currentTarget.href;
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
   4. HTML 2 · DATOS (data/datos-publicos.json, generado por tools/procesar_datos.py)
   ========================================================================= */
const TER = { bp: { id: "bp" }, ba: { id: "ba" } };
const TER_NOMBRES = { bp: "Barrio Puerto", ba: "Buenos Aires" };
let DATOS = null;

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
function prepararTerritorio(t, d) {
  Object.assign(t, { nombre: d.nombre, lugar: d.lugar, geo: d.geometria, totales: d.totales, encuestas: d.encuestas,
                     fichas: d.fichas_observacion, reticula: d.reticula });
  const orden = ["facil", "medio", "dificil"];
  t.unidades = d.unidades.map((u) => {
    // orden de los dos colores de una predominancia mixta: de menor a mayor dificultad
    const p = [...u.predominio].sort((a, b) => orden.indexOf(a) - orden.indexOf(b));
    return { ...u, mixta: u.predominio.length > 1, p1: p[0], p2: p[p.length - 1] };
  });
  t.porId = Object.fromEntries(t.unidades.map((u) => [u.id, u]));
  t.franjas = d.franjas.filter((f) => f.unidad && t.porId[f.unidad]);   // sin ubicación verificable: no se dibuja
  t.evidencias = DATOS.evidencias.filter((e) => e.territorio === t.id);
  if (!CONFIG.rotulos[t.id]) {
    CONFIG.rotulos[t.id] = t.unidades.filter((u) => u.etiqueta)
      // V10: horizontales en el punto medio de su tramo; verticales en el tramo central (sin cambios)
      .map((u) => [u.etiqueta, u.eje, u.pos, u.eje === "h" ? (u.ext[0] + u.ext[1]) / 2 : 51]);
  }
}

/* =========================================================================
   5. HTML 2 · CONSTRUCCIÓN DE LAS TRAMAS
   ========================================================================= */
const grosorDe = (t, u) => (u.eje === "h" ? t.geo.grosorH : t.geo.grosorV);
/* V11 · Síntesis gráfica de la trama total (vistas «superpuestas» y «separadas», láminas 7 y 8).
   Cada franja física se dibuja (ninguna se omite) como un registro translúcido; su color es el de su
   propia valoración. Una variación determinista (misma semilla en cada visita) desplaza ligeramente
   cada franja a lo largo y a lo ancho de su eje y modifica su largo; algunas quedan parciales.
   El grosor no cambia. La densidad de color resultante crece con la cantidad de franjas de cada calle.
   Esta variación solo existe en esas dos vistas introductorias: en la comparación y en la vista
   individual todas las franjas vuelven a coincidir exactamente con su eje (datos sin alterar). */
function variacionTrama(el, clave, tanda, n, geo) {
  // Bordes nítidos: la variación toma pocos valores discretos y se comparte por calle, tanda y tono
  // (las franjas de un mismo grupo coinciden y su color se intensifica).
  const V = CONFIG.trama, r = semilla(clave), elegir = (l) => l[Math.floor(r() * l.length)];
  // V13 · Se conservan las tiradas de V12 en el mismo orden: el sentido de crecimiento, el carril y la
  // OPACIDAD de cada franja son idénticos a V12 (la irregularidad nueva no proviene de la transparencia).
  r(); r();                                   // V12: franja parcial y largo (reemplazados por componerFranja)
  const desdeFin = r() < .5;                  // extremo desde el que crece en la construcción
  r();                                        // V12: corrimiento (reemplazado por componerFranja)
  const carril = elegir(V.carriles), opacidad = elegir(V.opacidad);
  r();                                        // V12: azar del retardo de construcción (0)
  // V13 · Posición y largo finales: lámina 7 (superpuesta) y lámina 8 (separada, más sutil)
  const aplicar = (sufijo, [t0, t1]) => {
    const L = geo.b - geo.a, jl = (t1 - t0) / L, ja = desdeFin ? (t1 - geo.b) / L : (t0 - geo.a) / L;
    el.style.setProperty(`--${sufijo}ja`, (ja * 100).toFixed(2) + "%");                       // a lo largo (% del largo)
    el.style.setProperty(`--${sufijo}jl`, jl.toFixed(4));                                       // largo relativo
  };
  aplicar("t", componerFranja(geo, semilla(clave + "|superpuesta"), V.superpuesta, geo.limSup));
  aplicar("s", componerFranja(geo, semilla(clave + "|separada"), V.separada, geo.limSep));
  el.style.setProperty("--tjp", carril + "%");                                                 // a lo ancho (% del grosor)
  // Opacidad del grupo (calle + tanda + tono), repartida entre sus n franjas coincidentes: 1 − (1 − A)^(1/n)
  el.style.setProperty("--ta", (1 - Math.pow(1 - opacidad, 1 / Math.max(1, n))).toFixed(3));
  if (desdeFin) el.classList.add("desde-fin");
  if (tanda % 2 === 0) el.classList.add("sobre");   // tejido: las verticales de tandas alternas pasan por encima
  el.style.setProperty("--ret-cons", Math.round(tanda * V.pasoTanda) + "ms");
}
/* V13 · Composición diseñada de una franja (determinista: la misma en cada visita). Devuelve su tramo
   final [inicio, fin] en % del territorio, a lo largo de su eje. Cuatro tipos, como en la lámina 7:
     · desalineada: los dos extremos se corren hacia fuera o hacia dentro (valores discretos);
     · sobresale:   pieza anclada en un extremo de la calle que se prolonga fuera de la cuadrícula;
     · parcial:     pieza dentro de la cuadrícula, junto a un extremo (no en el centro);
     · completa:    coincide con su calle.
   El tramo se recorta a los límites [lim0, lim1] (zonas libres de la interfaz o del otro territorio). */
function componerFranja({ a, b }, rnd, P, [lim0, lim1]) {
  const L = b - a, x = rnd(), pick = (l) => l[Math.floor(rnd() * l.length)];
  let t0 = a, t1 = b;
  if (x < P.desalineada) {
    t0 = a - pick(P.extremos); t1 = b + pick(P.extremos);
  } else if (x < P.desalineada + P.sobresale) {
    const largo = pick(P.largoPieza) * L, saliente = pick(P.saliente);
    if (rnd() < .5) { t0 = a - saliente; t1 = t0 + largo; } else { t1 = b + saliente; t0 = t1 - largo; }
  } else if (x < P.desalineada + P.sobresale + P.parcial) {
    const largo = pick(P.largoParcial) * L, margen = pick(P.margen) * L;
    if (rnd() < .5) { t0 = a + margen; t1 = t0 + largo; } else { t1 = b - margen; t0 = t1 - largo; }
  }
  t0 = Math.max(lim0, t0); t1 = Math.min(lim1, t1);
  if (t1 - t0 < P.minimo * L) { const c = Math.min(lim1 - P.minimo * L / 2, Math.max(lim0 + P.minimo * L / 2, (t0 + t1) / 2)); t0 = c - P.minimo * L / 2; t1 = c + P.minimo * L / 2; }
  return [t0, t1];
}
function construirTrama(t) {
  const cont = $("#t-" + t.id);
  cont.innerHTML = "";
  const placa = document.createElement("div"); placa.className = "placa";
  const estira = document.createElement("div"); estira.className = "estira";
  placa.append(estira); cont.append(placa);
  const G = CONFIG.geometria;
  const tandas = [...new Set(t.franjas.map((f) => f.tanda))].sort();
  t.tandas = tandas;

  // CUERPO comparativo: grosor proporcional al total de franjas del territorio (regla en CONFIG.geometria)
  const maxTotal = Math.max(TER.bp.totales.general, TER.ba.totales.general);
  cont.style.setProperty("--grosor-cuerpo", `calc(var(--W) * ${(G.cuerpoComp * t.totales.general / maxTotal).toFixed(4)})`);

  // Planos comparativos (Sensación en la base → Superficie → Cuerpo; Tono = las franjas elevadas)
  estira.insertAdjacentHTML("beforeend", `
    <div class="plano plano-sensacion" data-capa="sensacion" role="button" tabindex="-1" aria-label="Nivel 04 Sensación de ${t.nombre}">${sensacionSVG()}</div>
    <div class="plano plano-superficie" data-capa="superficie" role="button" tabindex="-1" aria-label="Nivel 03 Superficie de ${t.nombre}"><i class="cara cara-a"></i><i class="cara cara-b"></i><i class="cara cara-c"></i><i class="cara cara-d"></i></div>
    <div class="plano plano-cuerpo" data-capa="cuerpo" role="button" tabindex="-1" aria-label="Nivel 02 Cuerpo de ${t.nombre}: ${t.totales.general} franjas"><i class="cara cara-a"></i><i class="cara cara-b"></i><i class="cara cara-c"></i><i class="cara cara-d"></i></div>`);

  // V8 · Retícula estructural: todos los ejes del módulo (BP 8 + 10, BA 7 + 10), incluidos los vacíos.
  const ret = document.createElement("div"); ret.className = "reticula"; ret.setAttribute("aria-hidden", "true");
  ["h", "v"].forEach((eje) => t.reticula[eje].forEach((pos) => {
    const e = document.createElement("i"), g = eje === "h" ? t.geo.grosorH : t.geo.grosorV;
    e.className = "eje-base " + eje;
    e.style.cssText = eje === "h" ? `left:3%;width:94%;top:${pos - g / 2}%;height:${g}%` : `top:4%;height:92%;left:${pos - g / 2}%;width:${g}%`;
    ret.append(e);
  }));
  estira.append(ret);

  // Franjas: una por franja física (columna «Cantidad» expandida), alineadas exactamente con su eje.
  // En reposo quedan bajo la «base»; se ven al desplegarse por tandas y como nivel Tono en la comparación.
  // Orden de dibujo (igual en ambos territorios): verticales y luego horizontales.
  // V9 · Franjas horizontales continuas: si en una tanda todas las franjas de la calle tienen el mismo
  // color, se dibujan a lo largo de toda la calle (el costado no aporta una respuesta distinta). Si los
  // costados recibieron colores distintos en la misma tanda, se conservan sus mitades. Los datos de
  // izquierda/derecha no se modifican.
  const coloresTanda = {};
  t.franjas.forEach((f) => { const k = f.unidad + "|" + f.tanda; (coloresTanda[k] = coloresTanda[k] || new Set()).add(f.cat); });
  const extDibujo = (f, u) => (u.eje === "h" && coloresTanda[f.unidad + "|" + f.tanda].size === 1 ? u.ext : f.ext || u.ext);
  const orden = [...t.franjas].sort((a, b) => {
    const ua = t.porId[a.unidad], ub = t.porId[b.unidad];
    if (ua.eje !== ub.eje) return ua.eje === "v" ? -1 : 1;
    if (ua !== ub) return t.unidades.indexOf(ua) - t.unidades.indexOf(ub);
    return Number(ua.predominio.includes(a.cat)) - Number(ub.predominio.includes(b.cat));
  });
  const grupos = {};   // franjas coincidentes en la trama total (misma calle, tanda y tono)
  t.franjas.forEach((f) => { const k = `${f.unidad}|${f.tanda}|${f.cat}`; grupos[k] = (grupos[k] || 0) + f.n; });
  const frag = document.createDocumentFragment();
  orden.forEach((f) => {
    const u = t.porId[f.unidad];
    const ti = Math.max(0, tandas.indexOf(f.tanda));
    for (let k = 0; k < f.n; k++) {
      const el = document.createElement("i");
      el.className = "franja " + u.eje;
      el.dataset.u = u.id; el.dataset.f = f.id;
      el.dataset.capa = "tono";
      const g = grosorDe(t, u);
      const [a, b] = extDibujo(f, u);
      el.style.cssText = u.eje === "h"
        ? `left:${a}%;width:${b - a}%;top:${u.pos - g / 2}%;height:${g}%;`
        : `top:${a}%;height:${b - a}%;left:${u.pos - g / 2}%;width:${g}%;`;
      el.style.setProperty("--c", CONFIG.categorias[f.cat].css);
      el.style.setProperty("--p1", CONFIG.categorias[u.p1]?.css || "var(--gris-franja)");
      el.style.setProperty("--p2", CONFIG.categorias[u.p2]?.css || "var(--gris-franja)");
      // V10: la separación entre tandas (--salto-tanda) se calcula según el espacio libre sobre la trama
      el.style.setProperty("--zt", `calc(var(--salto-tanda, calc(var(--W) * ${G.saltoTanda})) * ${ti + 1})`);
      el.dataset.tanda = f.tanda;
      // Escalonado espacial: cada capa sube después de la que queda debajo (altura final), y dentro de una
      // capa, primero lo que está más adelante (abajo en pantalla). El cierre recorre el orden inverso.
      const frente = (100 - (u.eje === "h" ? u.pos : 50)) * CONFIG.tiempos.retardoFrente;
      el.style.setProperty("--retardo", Math.round(ti * CONFIG.tiempos.retardoTanda + frente) + "ms");
      el.style.setProperty("--retardo-pliegue", Math.round((tandas.length - 1 - ti) * CONFIG.tiempos.retardoPliegue + (100 - frente) * .4) + "ms");
      const Lm = CONFIG.trama.limites, bajo = u.eje === "h" && u.pos + g / 2 > Lm.sup.yFlecha;
      variacionTrama(el, `${t.id}|${u.id}|${f.tanda}|${f.cat}`, ti, grupos[`${u.id}|${f.tanda}|${f.cat}`],
        { a, b, limSup: bajo ? Lm.sup.hFlecha : Lm.sup[u.eje], limSep: Lm.sep[t.id][u.eje] });
      frag.append(el);
    }
  });
  estira.append(frag);
  programarDesglose(t, estira, tandas);
  // Base (trama de origen): una huella por calle con su tono predominante (dos colores si hay empate).
  // Permanece anclada en todas las vistas; sobre ella se elevan las franjas o los niveles.
  const bases = document.createDocumentFragment();
  [...t.unidades].sort((a, b) => (a.eje === b.eje ? 0 : a.eje === "v" ? -1 : 1)).forEach((u) => {   // verticales debajo
    const el = document.createElement("i");
    el.className = "base " + u.eje; el.dataset.u = u.id;
    el.style.cssText = rect(t, u, 0);
    el.style.setProperty("--p1", CONFIG.categorias[u.p1]?.css || "var(--gris-franja)");
    el.style.setProperty("--p2", CONFIG.categorias[u.p2]?.css || "var(--gris-franja)");
    bases.append(el);
  });
  estira.append(bases);
  estira.insertAdjacentHTML("beforeend",
    `<div class="plano plano-tono" data-capa="tono" role="button" tabindex="-1" aria-label="Nivel 01 Tono de ${t.nombre}"></div>`);

  // Zonas seleccionables (una por unidad). Su grosor se amplía, pero nunca invade la zona de la
  // franja paralela vecina: así una franja no bloquea la selección de otra.
  const zonas = document.createElement("div"); zonas.className = "zonas";
  t.unidades.forEach((u) => {
    const z = document.createElement("button");
    z.type = "button"; z.className = "zona " + u.eje; z.dataset.u = u.id; z.tabIndex = -1;
    z.style.cssText = rectZona(t, u);
    z.setAttribute("aria-label", etiquetaZona(u));
    z.innerHTML = '<i class="nucleo"></i>';   // franja central: tiene prioridad en los cruces
    zonas.append(z);
  });
  // Anclas de los rótulos: dos puntos en el plano por calle, para ubicar y orientar el texto en pantalla
  const anclas = document.createElement("div"); anclas.className = "anclas"; anclas.setAttribute("aria-hidden", "true");
  const capa2d = document.createElement("div"); capa2d.className = "rotulos-2d"; capa2d.dataset.t = t.id; capa2d.setAttribute("aria-hidden", "true");
  // V10 · Cada rótulo tiene posiciones candidatas a lo largo de su calle (la principal y pequeños
  // corrimientos); si choca con otro, se corre en vez de ocultarse. Av. Corrientes nunca se oculta.
  (CONFIG.rotulos[t.id] || []).forEach(([texto, eje, pos, a], i) => {
    CORRIMIENTOS.forEach((d, c) => {
      const ac = Math.min(90, Math.max(6, a + d));
      const p = eje === "h" ? [[ac - 3, pos], [ac + 3, pos]] : [[pos, ac - 3], [pos, ac + 3]];
      p.forEach(([x, y], k) => { const m = document.createElement("i"); m.className = "ancla"; m.dataset.r = i; m.dataset.c = c; m.dataset.k = k;
        m.style.cssText = `left:${x}%;top:${y}%`; anclas.append(m); });
    });
    const r = document.createElement("span"); r.className = "rotulo-calle " + eje; r.dataset.r = i; r.dataset.c = 0; r.textContent = texto;
    if (ROTULOS_ESENCIALES.includes(texto)) r.dataset.esencial = "";
    capa2d.append(r);
  });
  $("#viz").append(capa2d);
  const toque = document.createElement("button");
  toque.type = "button"; toque.className = "toque"; toque.tabIndex = -1;
  toque.setAttribute("aria-label", `Desglosar la trama de ${t.nombre} por tandas`);
  estira.append(zonas, anclas, toque);
  t.franjasPorUnidad = {};
  $$(`#t-${t.id} .franja`).forEach((f) => (t.franjasPorUnidad[f.dataset.u] = t.franjasPorUnidad[f.dataset.u] || []).push(f));
  t.basePorUnidad = Object.fromEntries($$(`#t-${t.id} .base`).map((b) => [b.dataset.u, b]));
}

/* V9 · Secuencia del desglose por franjas (solo vista individual). Variables propias (--ret-sube,
   --ret-baja, --dur-sube, --dur-baja): no alteran los retardos del despliegue de los cuatro niveles. */
function programarDesglose(t, estira, tandas) {
  // V10 · La unidad de animación es la TANDA: todas sus franjas comparten retardo y duración.
  const D = CONFIG.tiempos.desglose;
  t.nTandas = tandas.length;
  $$(".franja", estira).forEach((el) => {
    const k = tandas.indexOf(el.dataset.tanda);
    el.style.setProperty("--ret-sube", k * D.capa + "ms");               // T01 0 ms, T02 320 ms, …, T14 4 160 ms
    el.style.setProperty("--dur-sube", D.sube + k * D.subePorCapa + "ms");
    el.style.setProperty("--ret-baja", `var(--rb-${k}, 0ms)`);           // se fija al cerrar (ver cerrarDesglose)
    el.style.setProperty("--dur-baja", D.baja + "ms");
  });
  // Sondas para medir cuánto sube en pantalla un píxel de elevación (perspectiva real de la escena)
  estira.insertAdjacentHTML("beforeend", '<i class="sonda" data-z="0"></i><i class="sonda" data-z="100"></i>');
}
/* V10 · Separación entre tandas: usa el espacio libre entre la trama y la barra superior (más un margen
   para el título del territorio), para que ninguna tanda quede cortada. Se mide con la escena quieta. */
function calcularSalto(t) {
  const ter = $("#t-" + t.id), D = CONFIG.tiempos.desglose;
  const [s0, s100] = $$(".sonda", ter).map((e) => e.getBoundingClientRect().top);
  const porPx = (s0 - s100) / 100;                                       // px de pantalla por px de elevación
  let tope = $(".barra").getBoundingClientRect().bottom + innerHeight * D.margenSuperior;
  const arriba = $(".reticula", ter).getBoundingClientRect().top;
  // V11 · Si el recuadro de información queda sobre la trama (celular), las tandas no suben detrás de él
  const p = $("#panel-ind").getBoundingClientRect(), r = $(".reticula", ter).getBoundingClientRect();
  if (p.height && p.bottom < arriba && p.left < r.right && p.right > r.left) tope = Math.max(tope, p.bottom + 12);
  // V12 · tampoco suben sobre el título del territorio (lámina 17: nombre grande arriba a la izquierda)
  const ti = $("#titulo-ter").getBoundingClientRect();
  if (ti.height && ti.left < r.right && ti.right > r.left) tope = Math.max(tope, ti.bottom + 12);
  const W = ter.offsetWidth;
  if (!(porPx > 0) || !W) return;
  const salto = Math.max(W * D.saltoMin, Math.min(W * D.saltoMax, (arriba - tope) / porPx / t.nTandas));
  ter.style.setProperty("--salto-tanda", salto.toFixed(1) + "px");
}
const escenaQuieta = (ter) => !ter.getAnimations({ subtree: true }).some((a) => a.playState === "running" &&
  !(a.effect?.target?.classList?.contains("franja")));
/* Cierre en orden inverso, solo para las tandas que alcanzaron a iniciar su subida: la más alta baja
   primero; las que aún no subían se quedan en la base (sin esperas ni saltos). */
function cerrarDesglose(t) {
  const ter = $("#t-" + t.id), D = CONFIG.tiempos.desglose;
  const iniciadas = Math.min(t.nTandas, Math.floor((performance.now() - (t.inicioDesglose || 0)) / D.capa) + 1);
  for (let k = 0; k < t.nTandas; k++)
    ter.style.setProperty(`--rb-${k}`, (k < iniciadas ? (iniciadas - 1 - k) * D.capaCierre : 0) + "ms");
}
function rect(t, u, extra = 0) {
  const [a, b] = u.ext, g = grosorDe(t, u) + extra;
  return u.eje === "h" ? `left:${a}%;width:${b - a}%;top:${u.pos - g / 2}%;height:${g}%`
                       : `top:${a}%;height:${b - a}%;left:${u.pos - g / 2}%;width:${g}%`;
}
function rectZona(t, u) {
  const g = grosorDe(t, u);
  const solapa = (v) => v.eje === u.eje && v.ext[0] < u.ext[1] && v.ext[1] > u.ext[0];
  const vecinas = t.unidades.filter((v) => v !== u && solapa(v) && v.pos !== u.pos);
  const d = Math.min(Infinity, ...vecinas.map((v) => Math.abs(v.pos - u.pos)));
  const ancho = Math.max(g * .8, Math.min(g + 2.6, d - .3));      // ampliación sin solapar a la vecina
  // Eje compartido (BP: los dos intertramos entre Sotomayor 2 y Almirante Muñoz): el área seleccionable
  // se divide en carriles, uno por unidad, sin duplicar el eje visible.
  const comparten = t.unidades.filter((v) => solapa(v) && v.pos === u.pos);
  const n = comparten.length, i = comparten.indexOf(u);
  const ini = u.pos - ancho / 2 + ancho * i / n, w = ancho / n;
  const [a, b] = u.ext;
  return u.eje === "h" ? `left:${a - 1}%;width:${b - a + 2}%;top:${ini}%;height:${w}%`
                       : `top:${a - 1}%;height:${b - a + 2}%;left:${ini}%;width:${w}%`;
}

/* Rótulos en pantalla: se proyectan desde dos anclas del plano, de modo que siguen la franja
   (posición y dirección en perspectiva) pero con letra plana, legible y de tamaño estable. */
let siguiendoRotulos = 0;
const CORRIMIENTOS = [0, 5, -5, 10, -10];
const ROTULOS_ESENCIALES = ["Av. Corrientes"];
function colocarRotulos(conColisiones = true) {
  const t = S.territorio, capa = t && $(`.rotulos-2d[data-t="${t}"]`);
  $$(".rotulos-2d").forEach((c) => c.classList.toggle("visible", c === capa && ["datos", "calle"].includes(S.vista)));
  if (!capa || !["datos", "calle"].includes(S.vista)) return;
  const base = $("#viz").getBoundingClientRect();
  const centro = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2 - base.left, r.top + r.height / 2 - base.top]; };
  // posición (centro del rótulo) y ángulo de la calle para una candidata
  const geo = (r, c) => {
    const [a, b] = [0, 1].map((k) => centro($(`#t-${t} .ancla[data-r="${r.dataset.r}"][data-c="${c}"][data-k="${k}"]`)));
    let ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
    if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
    return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, ang };
  };
  const poner = (r, g) => { r.style.transform = `translate(${g.x.toFixed(1)}px, ${g.y.toFixed(1)}px) rotate(${g.ang.toFixed(1)}deg) translate(-50%, -50%)`; };
  const rotulos = $$(".rotulo-calle", capa);
  // Durante una transición: solo se sigue la posición elegida (sin calcular choques)
  if (!conColisiones) { rotulos.forEach((r) => poner(r, geo(r, r.dataset.c || 0))); return; }
  const caja = (g, w, h) => {
    const c = Math.cos(g.ang * Math.PI / 180), s = Math.sin(g.ang * Math.PI / 180);
    return [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([x, y]) => [g.x + x * c - y * s, g.y + x * s + y * c]);
  };
  const cajas = [];
  const orden = [...rotulos].sort((a, b) => ("esencial" in b.dataset) - ("esencial" in a.dataset));   // esenciales primero
  orden.forEach((r) => {
    const w = r.offsetWidth, h = r.offsetHeight;
    let elegida = null;
    for (let c = 0; c < CORRIMIENTOS.length && elegida === null; c++) {
      const g = geo(r, c), k = caja(g, w, h);
      if (!cajas.some((q) => !separadas(q, k))) { elegida = c; cajas.push(k); poner(r, g); }
    }
    if (elegida === null && "esencial" in r.dataset) { elegida = 0; const g = geo(r, 0); cajas.push(caja(g, w, h)); poner(r, g); }
    r.dataset.c = elegida ?? 0;
    r.classList.toggle("omitido", elegida === null);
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
  const paso = () => {
    const sigue = performance.now() < siguiendoRotulos;
    colocarRotulos(!sigue);
    if (sigue) requestAnimationFrame(paso); else siguiendoRotulos = 0;
  };
  requestAnimationFrame(paso);
}

/* Nivel Sensación (comparación): contorno en zigzag ordenado y redondeado.
   Paso y amplitud regulares; vértices suavizados (Chaikin). Sin animación: no representa datos. */
function sensacionSVG() {
  const p = [], paso = 7.5, amp = 2.6;
  const lado = (x0, y0, x1, y1, nx, ny) => {
    const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / paso);
    for (let i = 0; i < n; i++) {
      const s = i / n, a = (i % 2 ? 1 : -1) * amp;
      p.push([x0 + (x1 - x0) * s + nx * a, y0 + (y1 - y0) * s + ny * a]);
    }
  };
  lado(3, 3, 97, 3, 0, 1); lado(97, 3, 97, 97, -1, 0); lado(97, 97, 3, 97, 0, -1); lado(3, 97, 3, 3, 1, 0);
  const d = trazo(chaikin(p, 1, true), true);   // una pasada: vértices redondeados, zigzag reconocible
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="linea" d="${d}"/></svg>`;
}
/* Nivel Sensación (individual): zigzag continuo a lo largo de la calle, con vértices redondeados */
function zigzagCalle(eje) {
  const p = [], tramos = 10;
  for (let k = 0; k <= tramos; k++) p.push([k * 100 / tramos, k % 2 ? 18 : 82]);
  const q = chaikin(p, 1).map(([x, y]) => (eje === "h" ? [x, y] : [y, x]));
  return trazo(q);
}
function textoPredominio(u) {
  if (!u.predominio.length) return "sin franjas";
  if (u.mixta) return "predominancia mixta " + [u.p1, u.p2].map((c) => CONFIG.categorias[c].corto).join(" y ");
  return "predominancia de tránsito " + CONFIG.categorias[u.p1].corto;
}
const etiquetaZona = (u) => `${u.nombre}: ${textoPredominio(u)}, ${u.total} ${plural(u.total, "franja", "franjas")}`;

/* V11 · Niveles con información específica de una calle o tramo (regla única para pila y panel):
     Tono y Cuerpo: siempre (provienen de las franjas de la propia calle).
     Superficie: la calle fue nombrada en las encuestas como lugar de mayor o menor dificultad, o existe
                 al menos un registro de condiciones (ficha o comentario) vinculado explícitamente a ella.
     Sensación:  existe al menos un registro con sensaciones vinculado explícitamente a ella.
   Los resultados generales del territorio NO cuentan: no describen una calle en particular. */
const registrosCalle = (t, u) => t.evidencias.filter((e) => e.unidades.includes(u.id));
function nivelesConDatos(t, u) {
  const regs = registrosCalle(t, u), m = u.menciones || { mayor: 0, menor: 0 };
  return {
    tono: u.total > 0,
    cuerpo: u.total > 0,
    superficie: m.mayor + m.menor > 0 || regs.some((e) => e.superficie.length),
    sensacion: regs.some((e) => e.sensacion.length)
  };
}
/* Pila de niveles sobre la calle seleccionada. V11: siempre cuatro niveles; los que no tienen
   información específica se dibujan en gris claro con borde discontinuo (.sin-datos), distinto del
   gris oscuro texturado propio de Superficie. Todas las capas comparten la misma huella y la misma
   lógica de elevación en ambos territorios: solo cambia el grosor de Cuerpo, que responde al dato. */
function construirPila(t, u) {
  const estira = $(`#t-${t.id} .estira`);
  const pila = document.createElement("div");
  pila.className = "pila " + u.eje; pila.dataset.u = u.id;
  pila.style.cssText = rect(t, u, 0);
  const maxU = Math.max(...TER.bp.unidades.map((x) => x.total), ...TER.ba.unidades.map((x) => x.total));
  const grosor = Math.max(.004, CONFIG.geometria.cuerpoInd * u.total / maxU);
  const orden = ["sensacion", "superficie", "cuerpo", "tono"];
  const con = nivelesConDatos(t, u);
  orden.forEach((n, i) => {
    const d = CONFIG.niveles.find((x) => x.id === n);
    const el = document.createElement("div");
    el.className = `nivel nivel-${n} ${u.eje}` + (con[n] ? "" : " sin-datos"); el.dataset.capa = n;
    el.setAttribute("role", "button"); el.tabIndex = 0;
    el.setAttribute("aria-pressed", "false");
    el.setAttribute("aria-label", `Nivel ${d.num} ${d.nombre} de ${u.nombre}` + (con[n] ? "" : ": sin información específica"));
    el.style.setProperty("--retardo", i * 80 + "ms");
    if (n === "tono") { el.style.setProperty("--p1", CONFIG.categorias[u.p1].css); el.style.setProperty("--p2", CONFIG.categorias[u.p2].css); }
    if (n === "cuerpo" || n === "superficie") el.innerHTML = '<i class="cara cara-a"></i><i class="cara cara-b"></i><i class="cara cara-c"></i><i class="cara cara-d"></i>';
    if (n === "cuerpo") el.style.setProperty("--grosor", `calc(var(--W) * ${grosor.toFixed(4)})`);
    if (n === "sensacion") el.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="linea" d="${zigzagCalle(u.eje)}"/></svg>`;
    pila.append(el);
  });
  estira.append(pila);
  requestAnimationFrame(() => requestAnimationFrame(() => pila.classList.add("abierta")));
  return pila;
}

/* =========================================================================
   6. HTML 2 · ESTADO, TRANSICIONES Y NAVEGACIÓN
   Estados persistentes (historial de la flecha):
     superpuestas → separadas → comparar (tono) → capas (nivel)
                             → individual → datos → calle (unidad, nivel)
   Estados efímeros (no entran al historial): tonoPrevio, nivelPrevio, unidadPrevia, explotado.
   Regreso general: el título «Tramas del tránsito» lleva a la selección de territorios (solo en HTML 2).
   ========================================================================= */
const VISTAS_TONO = ["comparar", "capas"];
const VISTAS_INDIVIDUAL = ["individual", "datos", "calle"];
let S = { vista: "superpuestas", territorio: null, tono: null, unidad: null, nivel: null };
const CACHE = { filtro: null, sel: null };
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
  // V11: los cuatro niveles son seleccionables en toda calle (los grises muestran un estado informativo)
  if (n.nivel && !CONFIG.niveles.some((x) => x.id === n.nivel)) n.nivel = null;
  return n;
}
let temporizadorDesde = null, temporizadorSalto = null;
function ir(cambios) {
  clearTimeout(temporizadorCapas);
  clearTimeout(temporizadorNivel);
  terminarConstruccion();
  const antes = S;
  // V10 · «Separar territorios»: animación continua desde la posición superpuesta (ver separarTerritorios)
  const separando = antes.vista === "superpuestas" && cambios.vista === "separadas" && !movimientoReducido();
  if (!separando && cambios.vista && cambios.vista !== antes.vista) cortarSeparacion();
  const inicio = separando ? ["bp", "ba"].map((k) => { const cs = getComputedStyle($("#t-" + k)); return { tr: cs.translate, s: cs.scale }; }) : null;
  if (separando) document.body.setAttribute("data-desde-superpuestas", "");
  S = normalizar({ ...S, ...cambios });
  if (S.vista !== antes.vista) { E.tonoPrevio = null; E.nivelPrevio = null; E.unidadPrevia = null; E.explotado = false; }
  if (S.unidad !== antes.unidad) E.nivelPrevio = null;
  render(antes);
  if (separando) separarTerritorios(inicio);
}
/* V10 · Separación de territorios (Web Animations, misma técnica que FLIP):
   1) se leen las posiciones superpuestas; 2) se aplica el estado «separadas» sin transición CSS de
   posición; 3) se anima desde la posición inicial a la final con fotogramas calculados:
   el desplazamiento horizontal arranca primero y domina la primera mitad; el vertical y la reducción
   de escala lo acompañan con un pequeño retraso. Curva sinusoidal (sin rebotes). 2,4 s.
   Los botones aparecen al terminar (se retira la marca solo en onfinish: sin cortes anticipados). */
const SEPARACION = { duracion: 2400, finX: .88, retrasoY: .14, retrasoEscala: .04, pasos: 30 };
let animSeparacion = [];
function separarTerritorios(inicio) {
  const easing = (x) => -(Math.cos(Math.PI * Math.min(1, Math.max(0, x))) - 1) / 2;   // sinusoidal de entrada y salida
  const px = (v) => v.split(" ").map(parseFloat).concat([0, 0]).slice(0, 2);
  animSeparacion = ["bp", "ba"].map((k, i) => {
    const el = $("#t-" + k), fin = getComputedStyle(el);
    const [x0, y0] = px(inicio[i].tr), [x1, y1] = px(fin.translate), s0 = parseFloat(inicio[i].s) || 1, s1 = parseFloat(fin.scale) || 1;
    const horizontal = Math.abs(x1 - x0) >= Math.abs(y1 - y0);   // en celular el recorrido es vertical: sin retraso
    const fotos = [];
    for (let n = 0; n <= SEPARACION.pasos; n++) {
      const t = n / SEPARACION.pasos;
      // el desplazamiento horizontal se completa al 88 % del tiempo: a los ¾ los territorios ya están separados
      const px_ = horizontal ? easing(t / SEPARACION.finX) : easing(t), py = horizontal ? easing((t - SEPARACION.retrasoY) / (1 - SEPARACION.retrasoY)) : px_;
      // la escala termina junto con el desplazamiento horizontal: los bordes exteriores avanzan siempre hacia afuera
      const ps = easing((t - SEPARACION.retrasoEscala) / ((horizontal ? SEPARACION.finX : 1) - SEPARACION.retrasoEscala));
      fotos.push({ offset: t, translate: `${(x0 + (x1 - x0) * px_).toFixed(2)}px ${(y0 + (y1 - y0) * py).toFixed(2)}px`, scale: String(s0 + (s1 - s0) * ps) });
    }
    return el.animate(fotos, { duration: SEPARACION.duracion, easing: "linear" });
  });
  Promise.all(animSeparacion.map((a) => a.finished)).then(() => {
    animSeparacion = [];
    const el = $("#eleccion");
    el.style.transitionDelay = "0ms";                     // los botones aparecen al llegar (sin espera extra)
    document.body.removeAttribute("data-desde-superpuestas");
    setTimeout(() => el.style.removeProperty("transition-delay"), 500);
  }).catch(() => {});
}
/* Si se navega durante la separación, se continúa desde la posición actual (sin saltos) */
function cortarSeparacion() {
  if (!animSeparacion.length) { document.body.removeAttribute("data-desde-superpuestas"); return; }
  animSeparacion.forEach((a) => { try { a.commitStyles(); } catch (e) {} a.cancel(); });
  const els = ["bp", "ba"].map((k) => $("#t-" + k));
  animSeparacion = [];
  document.body.removeAttribute("data-desde-superpuestas");
  requestAnimationFrame(() => els.forEach((el) => { el.style.removeProperty("translate"); el.style.removeProperty("scale"); }));
}

/* Flecha única: estado inmediatamente anterior */
function atras() {
  if (S.nivel) return ir({ nivel: null });                          // panel → despliegue de capas (conserva calle/tono)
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
/* Título de la barra (solo HTML 2): regreso general a la selección de territorios */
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

  ["bp", "ba"].forEach((k) => $("#t-" + k).classList.toggle("foco", S.territorio === k));

  // Rendimiento (V8): las clases de franjas y bases solo se recalculan cuando cambia lo que las determina,
  // no en cada previsualización de nivel o movimiento del cursor.
  const claveFiltro = filtro || "";
  if (CACHE.filtro !== claveFiltro) {
    CACHE.filtro = claveFiltro;
    ["bp", "ba"].forEach((k) => {
      const t = TER[k];
      t.unidades.forEach((u) => {
        const dentro = !!filtro && u.predominio.includes(filtro);
        t.basePorUnidad[u.id].classList.toggle("en-tono", dentro);
        (t.franjasPorUnidad[u.id] || []).forEach((f) => f.classList.toggle("en-tono", dentro));
      });
    });
    $$(".tono-btn").forEach((x) => x.classList.toggle("en-tono", filtro === x.dataset.tono));
  }
  const claveSel = `${S.vista}|${S.territorio}|${S.unidad}`;
  if (CACHE.sel !== claveSel) {
    CACHE.sel = claveSel;
    ["bp", "ba"].forEach((k) => Object.entries(TER[k].basePorUnidad).forEach(([id, el]) => {
      el.classList.toggle("activa", S.vista === "datos" && S.territorio === k && E.unidadPrevia === id);
      el.classList.toggle("seleccionada", S.vista === "calle" && S.territorio === k && S.unidad === id);
    }));
    // Elementos enfocables según el estado (teclado)
    const enCapas = S.vista === "capas";
    $$(".plano").forEach((p) => (p.tabIndex = enCapas ? 0 : -1));
    $$(".zona").forEach((z) => (z.tabIndex = ["datos", "calle"].includes(S.vista) && z.closest(".territorio").classList.contains("foco") ? 0 : -1));
    $$(".toque").forEach((z) => (z.tabIndex = S.vista === "individual" && z.closest(".territorio").classList.contains("foco") ? 0 : -1));
  }
  b.toggleAttribute("data-hay-activa", S.vista === "datos" && !!E.unidadPrevia);
  $$(".tono-btn").forEach((x) => x.setAttribute("aria-pressed", String(S.tono === x.dataset.tono)));
  // V11 · Nivel seleccionado (persistente) frente a previsualizado: aria-pressed y clase .fijo
  $$(".nivel, .plano").forEach((x) => { const fijo = S.nivel === x.dataset.capa; x.classList.toggle("fijo", fijo);
    if (x.classList.contains("nivel") || S.vista === "capas") x.setAttribute("aria-pressed", String(fijo)); });
  if (S.vista !== "separadas") delete b.dataset.sobre;

  actualizarPila(antes);
  if (S.vista === "individual" && (antes.vista !== "individual" || antes.territorio !== S.territorio)) {
    clearTimeout(temporizadorSalto);
    temporizadorSalto = setTimeout(() => { if (S.vista === "individual" && !E.explotado) calcularSalto(TER[S.territorio]); }, CONFIG.tiempos.separar + 150);
  }
  if (antes.vista !== S.vista || antes.territorio !== S.territorio || antes.unidad !== S.unidad) seguirRotulos();

  if (S.territorio) {
    const t = TER[S.territorio];
    $("#titulo-nombre").textContent = t.nombre;
    $("#titulo-lugar").textContent = t.lugar;
  }
  $("#flecha").setAttribute("aria-label", S.vista === "superpuestas" ? "Volver al estudio" : "Volver al estado anterior");

  // V11 · Paneles: el recuadro existe en toda la vista; su contenido depende de (vista, nivel visible,
  // modo). Se regenera solo cuando esa clave cambia (no en cada movimiento del cursor).
  const modo = !nv ? "leyenda" : nv === S.nivel ? "fijo" : "previo";
  const pc = $("#panel-comp"), claveComp = S.vista === "capas" ? `${nv}|${S.tono}|${modo}|${S.nivel}` : "";
  if (pc.dataset.clave !== claveComp) {
    pc.innerHTML = !claveComp ? "" : nv ? panelComparativo(nv, S.tono, modo) : leyendaComparativa();
    pc.classList.toggle("con-leyenda", S.vista === "capas" && !nv);
    pc.dataset.clave = claveComp;
  }
  const pi = $("#panel-ind");
  const clave = VISTAS_INDIVIDUAL.includes(S.vista) ? `${S.vista}|${S.territorio}|${S.unidad}|${nv}|${modo}|${S.nivel}` : "";
  if (pi.dataset.clave !== clave) {
    const t = TER[S.territorio];
    pi.innerHTML = !clave ? "" : S.vista === "individual" ? panelDesglose()
      : S.vista === "datos" ? leyendaNiveles(t, null)
      : nv ? panelIndividual(t, t.porId[S.unidad], nv, modo) : leyendaNiveles(t, t.porId[S.unidad]);
    pi.dataset.panel = !clave ? "" : S.vista === "individual" ? "desglose" : nv ? "nivel" : "leyenda";
    pi.dataset.nivelPanel = S.vista === "calle" && nv ? nv : "";
    if (pi.dataset.vistaPrev !== S.vista + S.unidad || modo !== "previo") pi.scrollTop = 0;
    pi.dataset.vistaPrev = S.vista + S.unidad;
    pi.dataset.clave = clave;
  }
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
  superpuestas: "Tramas superpuestas de Barrio Puerto y del entorno de Plaza Lavalle.",
  separadas: "Territorios separados. Selecciona la trama de Barrio Puerto o de Buenos Aires para visualizarla, o compara territorios.",
  comparar: "Comparación: ambas tramas inclinadas. Elige un tono para filtrar.",
  capas: "Capas desplegadas. El recuadro muestra la leyenda de los cuatro niveles: Tono, Cuerpo, Superficie y Sensación.",
  individual: "Trama individual en perspectiva. Al desplegarla se separan sus tandas de recopilación.",
  datos: "Datos recopilados: selecciona una franja. El recuadro explica los cuatro niveles.",
  calle: "Niveles de datos desplegados sobre la calle seleccionada."
};
function anunciar(antes) {
  if (antes.vista === S.vista && antes.nivel === S.nivel && antes.unidad === S.unidad && antes.tono === S.tono) return;
  let t = ANUNCIOS[S.vista];
  if (S.territorio) t = `${TER[S.territorio].nombre}. ` + t;
  if (S.tono) t += ` Tono: ${CONFIG.categorias[S.tono].nombre}.`;
  if (S.unidad) t += ` Calle o tramo: ${TER[S.territorio].porId[S.unidad].nombre}.`;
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
/* V11 · Niveles: previsualización inmediata (hover o foco) y selección persistente (clic, toque, Enter).
   Al retirar el cursor se recupera el nivel seleccionado o, si no hay, la leyenda inicial; ese regreso
   espera CONFIG.graciaNivel ms y se cancela si el cursor entra en otro nivel (sin parpadeos). */
let temporizadorNivel = null;
function previsualizarNivel(n) {
  if (!["capas", "calle"].includes(S.vista)) return;
  clearTimeout(temporizadorNivel);
  const aplicar = () => { if (E.nivelPrevio !== n) { E.nivelPrevio = n; render(S); } };
  if (n) aplicar(); else temporizadorNivel = setTimeout(aplicar, CONFIG.graciaNivel);
}
function fijarNivel(n) {
  if (!["capas", "calle"].includes(S.vista)) return;
  clearTimeout(temporizadorNivel);
  E.nivelPrevio = null;
  ir({ nivel: n });
}

/* V11 · Construcción de la trama total al entrar en HTML 2 (por tandas). No bloquea: cualquier
   navegación la termina al instante. */
let temporizadorConstruccion = null;
function iniciarConstruccion() {
  if (movimientoReducido() || S.vista !== "superpuestas") return;
  const V = CONFIG.trama;
  document.body.style.setProperty("--crecer-trama", V.crecer + "ms");
  document.body.style.setProperty("--retardo-interfaz", V.interfaz + "ms");
  document.body.classList.add("construyendo");
  temporizadorConstruccion = setTimeout(terminarConstruccion, 13 * V.pasoTanda + V.azarTanda + V.crecer + 900);
}
function terminarConstruccion() {
  clearTimeout(temporizadorConstruccion);
  document.body.classList.remove("construyendo");
}

/* V11 · Selección de territorios: la trama es el control. Hover o foco amplían ligeramente la trama,
   muestran «Visualizar …» y atenúan la otra; clic o toque abren la vista individual. */
function sobreTerritorio(k) {
  if (S.vista !== "separadas" || document.body.hasAttribute("data-desde-superpuestas")) k = null;
  if (k) document.body.dataset.sobre = k; else delete document.body.dataset.sobre;
}

function enlazarEventos() {
  $("#separar").addEventListener("click", () => ir({ vista: "separadas" }));
  $$(".selector-ter").forEach((btn) => {
    const k = btn.dataset.t;
    btn.setAttribute("aria-label", `Visualizar ${TER_NOMBRES[k]}`);
    btn.addEventListener("pointerenter", (e) => { if (conPuntero(e)) sobreTerritorio(k); });
    btn.addEventListener("pointerleave", (e) => { if (conPuntero(e)) sobreTerritorio(null); });
    btn.addEventListener("focus", () => sobreTerritorio(k));
    btn.addEventListener("blur", () => sobreTerritorio(null));
    btn.addEventListener("click", () => { sobreTerritorio(null); ir({ vista: "individual", territorio: k }); });
  });
  $("#comparar").addEventListener("click", () => ir({ vista: "comparar" }));
  $("#ver-datos").addEventListener("click", () => ir({ vista: "datos" }));
  $("#flecha").addEventListener("click", atras);
  // Título: regreso directo a la selección de territorios (sin recargar ni salir de HTML 2)
  $("#titulo-viz").addEventListener("click", (e) => {
    e.preventDefault();
    if (S.vista !== "separadas") aSeleccion();
    $("#estado-anuncio").focus?.();
  });

  $$(".tono-btn").forEach((btn) => {
    const t = btn.dataset.tono;
    btn.addEventListener("pointerenter", (e) => { if (conPuntero(e)) previsualizarTono(t); });
    btn.addEventListener("pointerleave", (e) => { if (conPuntero(e)) previsualizarTono(null); });
    btn.addEventListener("focus", () => previsualizarTono(t));
    btn.addEventListener("blur", () => previsualizarTono(null));
    btn.addEventListener("click", () => fijarTono(t));
  });

  const escena = $("#escena");
  const nivelDe = (e) => e.target.closest?.("[data-capa]");
  escena.addEventListener("pointerover", (e) => { const n = nivelDe(e); if (n && conPuntero(e)) previsualizarNivel(n.dataset.capa); });
  escena.addEventListener("pointerout", (e) => {
    const n = nivelDe(e); if (!n || !conPuntero(e)) return;
    const destino = e.relatedTarget?.closest?.("[data-capa]");
    if (!destino) previsualizarNivel(null);
  });
  escena.addEventListener("focusin", (e) => {
    const n = nivelDe(e); if (n) previsualizarNivel(n.dataset.capa);
    const z = e.target.closest?.(".zona"); if (z && S.vista === "datos") resaltar(z.dataset.u);
    if (e.target.classList?.contains("toque") && e.target.matches(":focus-visible")) explotar(true);   // solo foco de teclado
  });
  escena.addEventListener("focusout", (e) => {
    if (nivelDe(e)) previsualizarNivel(null);
    if (e.target.closest?.(".zona") && S.vista === "datos" && !e.relatedTarget?.closest?.(".zona")) resaltar(null);
    if (e.target.classList?.contains("toque")) explotar(false);
  });
  escena.addEventListener("click", (e) => {
    const n = nivelDe(e);
    if (n && ["capas", "calle"].includes(S.vista)) return fijarNivel(n.dataset.capa);
    const z = e.target.closest(".zona");
    if (z && ["datos", "calle"].includes(S.vista)) {
      // se selecciona la franja que el usuario ve resaltada (en un cruce, la que venía recorriendo)
      const bajo = e.clientX || e.clientY ? zonasEn(e.clientX, e.clientY) : null;
      const u = bajo ? elegirZona(bajo, S.vista === "datos" ? E.unidadPrevia : null) || z.dataset.u : z.dataset.u;
      return ir({ vista: "calle", unidad: u, nivel: S.nivel });
    }
    if (e.target.classList.contains("toque") && !["mouse", "pen"].includes(e.pointerType)) explotar(!E.explotado);   // toque o Enter
  });
  escena.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("[role=button]")) { e.preventDefault(); e.target.click(); }
  });

  // Recorrido continuo de las franjas (modo datos): la franja que se venía recorriendo tiene prioridad
  // en los cruces y, al pasar por un hueco, el resaltado espera un instante antes de apagarse.
  let cuadro = 0, ultimo = null;
  escena.addEventListener("pointermove", (e) => {
    if (S.vista !== "datos" || !conPuntero(e)) return;
    ultimo = [e.clientX, e.clientY];
    if (cuadro) return;
    cuadro = requestAnimationFrame(() => {
      cuadro = 0;
      const u = elegirZona(zonasEn(...ultimo), E.unidadPrevia);
      if (!u) return programarApagado();
      clearTimeout(temporizadorResalte);
      resaltar(u);
    });
  });
  escena.addEventListener("pointerleave", () => { if (S.vista === "datos") programarApagado(); });

  // Desglose por tandas (vista individual): zona estable + retardo de salida, sin parpadeo
  $$(".territorio").forEach((ter) => {
    ter.addEventListener("pointerover", (e) => {
      if (S.vista !== "individual" || !conPuntero(e) || !e.target.classList.contains("toque")) return;
      explotar(true);
    });
    ter.addEventListener("pointerout", (e) => {
      if (S.vista !== "individual" || !conPuntero(e)) return;
      if (e.relatedTarget?.classList?.contains("toque")) return;
      explotar(false);
    });
  });

  addEventListener("keydown", (e) => { if (e.key === "Escape") { e.preventDefault(); atras(); } });
  addEventListener("pageshow", () => document.body.classList.remove("saliendo"));
  addEventListener("resize", () => {
    colocarRotulos();
    clearTimeout(temporizadorSalto);
    temporizadorSalto = setTimeout(() => { if (S.vista === "individual" && !E.explotado) calcularSalto(TER[S.territorio]); }, 300);
  });
}
/* Zonas bajo un punto (solo del territorio en foco): «núcleos» (franja central de cada zona) y zonas completas */
function zonasEn(x, y) {
  const els = document.elementsFromPoint(x, y).filter((el) => el.closest(".territorio.foco"));
  return { nucleos: els.filter((el) => el.classList.contains("nucleo")).map((el) => el.parentElement.dataset.u),
           zonas: els.filter((el) => el.classList.contains("zona")).map((el) => el.dataset.u) };
}
/* Prioridad en los cruces: 1) la unidad que se venía recorriendo, si el puntero sigue en su núcleo;
   2) el núcleo bajo el puntero; 3) la unidad previa si aún está en su zona; 4) la zona superior. */
function elegirZona({ nucleos, zonas }, previa) {
  if (previa && nucleos.includes(previa)) return previa;
  if (nucleos.length) return nucleos[0];
  if (previa && zonas.includes(previa)) return previa;
  return zonas[0] || null;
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
  t.basePorUnidad[E.unidadPrevia]?.classList.remove("activa");
  E.unidadPrevia = id;
  t.basePorUnidad[id]?.classList.add("activa");
  document.body.toggleAttribute("data-hay-activa", !!id);
}
function explotar(si) {
  clearTimeout(temporizadorSalida);
  const t = S.territorio && TER[S.territorio];
  if (si) {
    if (!E.explotado && t) {
      const ter = $("#t-" + t.id);
      if (escenaQuieta(ter) || !ter.style.getPropertyValue("--salto-tanda")) calcularSalto(t);
      t.inicioDesglose = performance.now();
      E.explotado = true; render(S);
    }
    return;
  }
  temporizadorSalida = setTimeout(() => {
    if (E.explotado) { if (t) cerrarDesglose(t); E.explotado = false; render(S); }
  }, CONFIG.tiempos.salidaHover);
}

/* =========================================================================
   7. HTML 2 · PANELES DE DATOS (V8)
   Sistema cromático de los niveles (igual en individual y comparación):
     01 Tono       → identidad morada; resultados con el color de su categoría de dificultad.
     02 Cuerpo     → identidad verde; cifras con el color de la categoría predominante.
     03 Superficie → título negro; condiciones con pictogramas (dificultó / no dificultó).
     04 Sensación  → identidad azul; «Favorables» en azul, «Desfavorables» en rojo.
   Sin fechas, códigos ni metadatos. Franjas y personas nunca comparten cifras.
   ========================================================================= */
const nombreSup = (c) => DATOS.superficie_categorias[c];
const mayus = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const FACTORES = ["estado", "cruces", "ruido", "iluminacion", "descanso"];
const ORDEN_OSCURO = ["dificil", "medio", "facil"];              // para cifras en empates: el más oscuro
const colorTexto = (c) => `var(--${c}-texto)`;
const catSpan = (c, texto = CONFIG.categorias[c].nombre.toLowerCase()) => `<span class="cat-${c}">${esc(texto)}</span>`;

/* Barra de dos tonos: desfavorable (morado oscuro) frente a favorable (azul) */
function barraDoble(des, fav, etiqueta) {
  const tot = des + fav || 1;
  return `<span class="barra-doble" role="img" aria-label="${esc(etiqueta)}"><i class="des" style="width:${(des / tot * 100).toFixed(1)}%"></i><i class="fav" style="width:${(fav / tot * 100).toFixed(1)}%"></i></span>`;
}
// V14 · Redacción de la leyenda: «Sí dificultó» / «No dificultó» (comparación y vistas individuales)
const LEYENDA_DOBLE = `<p class="leyenda-doble"><span><i class="des"></i>Sí dificultó</span><span><i class="fav"></i>No dificultó</span></p>`;
// V14 · Clave de color de las sensaciones del sector (colores originales: azul, morado oscuro, lila)
const LEYENDA_VALENCIA = `<p class="leyenda-doble leyenda-valencia"><span><i class="fav"></i>Favorables</span><span><i class="des"></i>Desfavorables</span><span><i class="amb"></i>Ambivalentes</span></p>`;

/* Condiciones del entorno: respuestas de todas las encuestas del sector (no de una calle) */
function aspectos(t, compacto = false) {
  const f = t.encuestas.factores;
  return `<div class="aspectos${compacto ? " compacto" : ""}">${FACTORES.map((c) => {
    const si = f[c].si, no = f[c].n - f[c].si;
    return `<div class="aspecto">${icono(c)}<div><b>${nombreSup(c)}</b>
      ${barraDoble(si, no, `${si} respuestas indican que dificultó y ${no} que no dificultó`)}
      ${compacto ? `<span class="asp-txt"><span class="des">${si} sí dificultó</span> · <span class="fav">${no} no dificultó</span></span>`
                 : `<span class="asp-txt"><span class="des">${si} ${plural(si, "respuesta indica", "respuestas indican")} que dificultó el tránsito.</span>
                    <span class="fav">${no} ${plural(no, "respuesta indica", "respuestas indican")} que no dificultó el tránsito.</span></span>`}</div></div>`;
  }).join("")}</div>`;
}
/* Emociones del territorio agrupadas por valencia; el tamaño de la palabra indica cuánto se mencionó */
function emocionesPorValencia(t) {
  const V = DATOS.valencia_emociones, g = { favorable: [], desfavorable: [], ambivalente: [] };
  Object.entries(t.encuestas.emociones).forEach(([p, n]) => {
    const k = Object.keys(V).find((v) => V[v].includes(p)) || "ambivalente";
    g[k].push([p, n]);
  });
  const suma = (l) => l.reduce((a, [, n]) => a + n, 0);
  return { ...g, nFav: suma(g.favorable), nDes: suma(g.desfavorable) };
}
function palabras(lista, max = 4) {
  if (!lista.length) return '<span class="sin">—</span>';
  const tope = lista[0][1];
  return lista.slice(0, max).map(([p, n]) => `<span class="palabra" style="--peso:${(.85 + .45 * n / tope).toFixed(2)}">${esc(mayus(p))}</span>`).join('<span class="sep"> · </span>');
}
/* V10 · Un solo conjunto ordenado de palabras, sin subtítulos: el color indica la valencia
   (favorable = azul original, desfavorable = morado oscuro original, ambivalente = lila original).
   El tamaño de cada palabra indica cuántas veces se mencionó. */
function sensaciones(t, compacto = false) {
  const e = emocionesPorValencia(t);
  const n = compacto ? [3, 3, 2] : [6, 6, 4];
  const todas = [["fav", e.favorable.slice(0, n[0]), "favorable"], ["des", e.desfavorable.slice(0, n[1]), "desfavorable"], ["amb", e.ambivalente.slice(0, n[2]), "ambivalente"]];
  const tope = Math.max(1, ...todas.flatMap(([, l]) => l.map(([, v]) => v)));
  const html = todas.flatMap(([c, l, nombre]) => l.map(([p, v]) =>
    `<span class="palabra ${c}" title="Sensación ${nombre}" style="--peso:${(.85 + .45 * v / tope).toFixed(2)}">${esc(mayus(p))}</span>`)).join('<span class="sep"> · </span>');
  return `${barraDoble(e.nDes, e.nFav, "Proporción de sensaciones desfavorables y favorables mencionadas")}
    <p class="emo emo-conjunto">${html}</p>`;
}
/* Comentarios generales del territorio (reales, verificados y anonimizados), de ambos signos */
const comentariosTer = (t, val) => (t.encuestas.comentarios || []).filter((c) => c.valencia === val);
/* Una entrada de experiencia: sensación, comentario o ambos (si provienen del mismo registro) */
function entrada({ valencia, sensacion = [], texto = "" }) {
  return `<li class="exp ${valencia}">${sensacion.length ? `<span class="exp-sen">${esc(sensacion.map(mayus).join(" · "))}</span>` : ""}${texto ? `<span class="exp-txt">${esc(texto)}</span>` : ""}</li>`;
}
/* V10 · Máximo cuatro testimonios por categoría, sin controles «Ver más». Se priorizan entradas
   variadas (sensaciones distintas; luego las restantes en su orden original). Los datos no se recortan. */
function variados(l, max = 4) {
  const usadas = new Set(), elegidos = [];
  l.forEach((e) => { const clave = ((e.sensacion || [])[0] || e.texto || "").toLowerCase();
    if (elegidos.length < max && !usadas.has(clave)) { usadas.add(clave); elegidos.push(e); } });
  l.forEach((e) => { if (elegidos.length < max && !elegidos.includes(e)) elegidos.push(e); });
  return l.filter((e) => elegidos.includes(e));
}
function grupoExperiencias(lista, titulo = true) {
  const grupos = [["favorable", "Favorables"], ["desfavorable", "Desfavorables"], ["mixta", "Ambivalentes"]];
  return grupos.map(([k, tit]) => {
    const l = lista.filter((e) => e.valencia === k);
    if (!l.length) return "";
    return `<div class="exp-grupo ${k}">${titulo ? `<p class="emo-tit">${tit}</p>` : ""}<ul>${variados(l).map(entrada).join("")}</ul></div>`;
  }).join("");
}
/* Distribución 1–5 de la valoración en encuestas (escala propia: no se traduce a colores) */
function distribucion(enc) {
  const d = enc.dificultad, max = Math.max(...Object.values(d.distribucion));
  return `<span class="dist" role="img" aria-label="Valoraciones de 1 (muy fácil) a 5 (muy difícil): ${[1, 2, 3, 4, 5].map((k) => `${k}: ${d.distribucion[k]}`).join(", ")}">${
    [1, 2, 3, 4, 5].map((k) => `<i style="--h:${(d.distribucion[k] / max).toFixed(3)}"><b>${k}</b></i>`).join("")}</span>`;
}

function columnaComparativa(t, nivel, tono) {
  const cat = CONFIG.categorias[tono];
  const ids = t.unidades.filter((u) => u.predominio.includes(tono)).map((u) => u.id);
  const enc = t.encuestas;
  if (nivel === "tono") {
    const mix = t.unidades.filter((u) => ids.includes(u.id) && u.mixta);
    return `<p class="cifra" style="color:${colorTexto(tono)}">${ids.length} de ${t.unidades.length}</p>
      <p class="desc">calles o tramos presentan predominancia de ${catSpan(tono)}.</p>
      ${mix.length ? `<p class="nota">${mix.length} ${plural(mix.length, "de ellos está empatado", "de ellos están empatados")} con otra categoría.</p>` : ""}
      <p class="nota enc">${distribucion(enc)}<span>Valoración promedio en las encuestas: <b>${num(enc.dificultad.media)}</b> (1 = muy fácil · 5 = muy difícil)</span></p>`;
  }
  if (nivel === "cuerpo") {
    const n = t.totales[cat.excel], tot = t.totales.general;
    return `<p class="cifra" style="color:${colorTexto(tono)}">${n} de ${tot}</p><div class="barra-prop" role="img" aria-label="${n} de ${tot} franjas"><i style="width:${(n / tot * 100).toFixed(1)}%;background:${cat.css}"></i></div>
      <p class="desc">franjas registradas corresponden a ${catSpan(tono)}.</p>
      <p class="nota">El grosor de la capa verde representa las ${tot} franjas del territorio.</p>`;
  }
  if (nivel === "superficie") return aspectos(t, true);
  const f = comentariosTer(t, "favorable")[0], d = comentariosTer(t, "desfavorable")[0];
  return sensaciones(t, true) + `<ul class="exp-lista compacta">${[f && entrada(f), d && entrada(d)].filter(Boolean).join("")}</ul>`;
}
/* V11 · Textos explicativos (redacción entregada por la autora; no modificar sin su revisión) */
const TEXTOS = {
  desglose: {
    titulo: "Una trama construida desde distintas experiencias",
    parrafo: "Cada trama se construye a partir de sucesivas tandas de recopilación, en las que participaron generalmente entre tres y cuatro personas. Al desplegarlas, podemos observar cómo distintas respuestas se superponen, coinciden y se diferencian, dando forma a la percepción del tránsito en cada territorio."
  },
  niveles: {
    titulo: "Cuatro formas de observar el tránsito",
    intro: "Cada franja reúne distintas dimensiones de información. Explora los niveles para descubrir qué dificultad predomina, cuántas franjas se registraron, qué condiciones influyen en el recorrido y cómo lo experimentan las personas.",
    items: {
      tono: ["Tonalidad predominante", "Muestra qué nivel de dificultad predomina en las respuestas de una calle o sector."],
      cuerpo: ["Volumen de franjas", "Representa la cantidad de franjas registradas y cómo se distribuyen entre los distintos niveles de dificultad."],
      superficie: ["Condiciones del entorno", "Presenta las condiciones del entorno que las personas identificaron como facilitadoras o como dificultades para transitar."],
      sensacion: ["Experiencias mencionadas", "Reúne las emociones, percepciones y experiencias expresadas por las personas durante sus recorridos."]
    },
    grisTitulo: "Sobre los niveles grises",
    gris: "Los niveles grises indican que no se dispone de información específica vinculada a esa calle o tramo. Esto no significa que no existan condiciones o experiencias asociadas al lugar, sino que no fueron identificadas de manera particular en las respuestas recopiladas.",
    sinDatos: "No se registraron respuestas específicas vinculadas a esta calle o tramo para este nivel."
  },
  comparacion: "Observa cómo una misma dimensión del tránsito se manifiesta de forma diferente en ambos territorios."
};
const instruccionDesglose = () => (matchMedia("(hover: none)").matches
  ? "Toca la trama para ver el desglose de capas" : "Pasa el cursor sobre las franjas para ver el desglose de capas");

/* Vista individual, antes de «Ver datos recopilados»: explica el desglose por TANDAS (T01, T02…),
   que no debe confundirse con los cuatro niveles. El texto queda fijo durante la animación. */
function panelDesglose() {
  return `<p class="panel-instruccion">${esc(instruccionDesglose())}</p>
    <h2 class="h2-desglose">${esc(TEXTOS.desglose.titulo)}</h2><p class="par">${esc(TEXTOS.desglose.parrafo)}</p>`;
}
/* Estado inicial del recuadro de niveles (vista «datos» y calle sin nivel visible). Con una calle,
   cada nivel sin información específica se marca en gris en la propia leyenda. */
function leyendaNiveles(t, u) {
  const L = TEXTOS.niveles, con = u ? nivelesConDatos(t, u) : null;
  const instr = !u ? "Selecciona una franja para desplegar sus niveles de datos"
    : matchMedia("(hover: none)").matches ? "Toca un nivel para ver y mantener su información" : "Pasa el cursor sobre un nivel para ver su información; haz clic para mantenerla";
  return `<p class="panel-instruccion">${esc(instr)}</p>
    ${u ? `<p class="calle-sel">${esc(u.nombre)}</p>` : ""}
    <h2>${esc(L.titulo)}</h2><p class="par">${esc(L.intro)}</p>
    <ul class="leyenda-niveles">${CONFIG.niveles.map((n) => {
      const gris = con && !con[n.id];
      return `<li class="ln ln-${n.id}${gris ? " gris" : ""}"><span class="muestra-nivel" aria-hidden="true"></span><div>
        <p class="ln-tit"><span class="etq etq-${n.id}">${n.num} ${n.nombre.toUpperCase()}</span> — ${esc(L.items[n.id][0])}</p>
        <p class="ln-txt">${esc(L.items[n.id][1])}</p>${gris ? `<p class="ln-gris">Sin información específica en esta calle o tramo.</p>` : ""}</div></li>`;
    }).join("")}</ul>
    <div class="nota-gris"><p class="ln-tit"><span class="muestra-nivel gris" aria-hidden="true"></span>${esc(L.grisTitulo)}</p><p>${esc(L.gris)}</p></div>`;
}
/* Estado inicial del recuadro comparativo (lámina 11): instrucción contextual breve + leyenda */
function leyendaComparativa() {
  const L = TEXTOS.niveles;
  const instr = matchMedia("(hover: none)").matches ? "Toca un nivel para ver sus datos." : "Pasa el cursor o haz clic sobre un nivel.";
  // V12 · Lámina 11: etiqueta e instrucción a la izquierda (el título largo queda en la vista individual)
  return `<h2 class="etq lc-cabecera">Niveles de información</h2><section class="lc-intro">
      <p class="nota">${esc(TEXTOS.comparacion)}</p><p class="nota instr">${esc(instr)}</p></section>` +
    CONFIG.niveles.map((n) => `<section class="ln ln-${n.id}"><span class="muestra-nivel" aria-hidden="true"></span>
      <p class="ln-tit"><span class="etq etq-${n.id}">${n.num} ${n.nombre.toUpperCase()}</span></p><p class="ln-txt">${esc(L.items[n.id][0])}</p></section>`).join("");
}
const estadoNivel = (modo) => (modo === "previo"
  ? `<p class="estado-nivel previo">Vista previa${matchMedia("(hover: none)").matches ? "" : " · clic o Enter para mantenerla"}</p>`
  : `<p class="estado-nivel fijo">Nivel seleccionado</p>`);

function panelComparativo(nivel, tono, modo = "fijo") {
  const d = CONFIG.niveles.find((n) => n.id === nivel);
  const cat = CONFIG.categorias[tono];
  const titulo = nivel === "tono" ? `<h2 style="color:${colorTexto(tono)}">${esc(cat.nombre)}</h2>` : `<h2 class="h2-${nivel}">${esc(d.comp)}</h2>`;
  // V11: Superficie y Sensación de la comparación son resultados generales de cada territorio (encuestas)
  const sub = nivel === "superficie" ? `<p class="nota">Resultados generales de cada sector (encuestas)</p>${LEYENDA_DOBLE}`
            : nivel === "sensacion" ? `<p class="nota">Cómo se sienten las personas · resultados generales de cada territorio</p>`
            : nivel === "cuerpo" ? `<p class="nota">${catSpan(tono, cat.nombre)}</p>` : "";
  return `<section>${estadoNivel(modo)}<span class="etq etq-${nivel}">${d.num} ${d.nombre}</span>${titulo}${sub}</section>
    <section aria-label="Barrio Puerto"><span class="ter">Barrio Puerto</span>${columnaComparativa(TER.bp, nivel, tono)}</section>
    <section aria-label="Buenos Aires, entorno de Plaza Lavalle"><span class="ter">Buenos Aires</span>${columnaComparativa(TER.ba, nivel, tono)}</section>`;
}

/* V14 · Contexto del territorio en la vista individual (Superficie y Sensación). Reutiliza los mismos
   resúmenes de la comparación —aspectos(), sensaciones() y los comentarios del territorio— sin
   reprocesar datos. Va en un bloque propio, rotulado como resultado general del sector: nunca se
   atribuye a la calle seleccionada. «excluir»: textos ya mostrados como propios de la calle. */
function contextoSector(t, nivel, excluir = []) {
  const aviso = (txt) => `<p class="aviso">${esc(txt)}</p>`;
  if (nivel === "superficie") {
    // V15 · Observaciones de terreno del sector: fichas cuya ubicación no se asocia de forma verificable a
    //       una calle (p. ej., interior de Plaza Lavalle), marcadas en los datos con «vista_sector». Van
    //       aparte de las encuestas: las barras cuentan registros, no personas, y no se suman a las encuestas.
    const obs = t.evidencias.filter((e) => e.vista_sector && !e.unidades.length && e.superficie.length);
    return `<section class="contexto-sector" aria-label="Resultados generales del sector">
      <h3 class="sub-ctx">Resultados generales del sector</h3>
      ${aviso(`Respuestas de las ${t.encuestas.factores.estado.n} encuestas de ${t.nombre} sobre el recorrido en general; no se refieren a esta calle.`)}
      ${LEYENDA_DOBLE}${aspectos(t)}
      ${obs.length ? `<h3 class="sub sec">Observaciones de terreno en el sector</h3>
        ${aviso(`${obs.length} registros de fichas de observación (no son respuestas de encuesta). Las barras cuentan registros, no personas.`)}
        ${LEYENDA_DOBLE}${condicionesCalle(obs)}
        <ul class="obs">${obs.map((e) => `<li class="${e.valencia}"><span class="obs-iconos">${e.superficie.map(icono).join("")}</span>${esc(e.texto)}</li>`).join("")}</ul>` : ""}</section>`;
  }
  if (nivel === "sensacion") {
    const ya = new Set(excluir);
    const testimonios = (t.encuestas.comentarios || []).filter((c) => c.tema === "sensacion" && !ya.has(c.texto))
      .map((c) => ({ valencia: c.valencia, texto: c.texto }));
    return `<section class="contexto-sector" aria-label="Experiencias generales del sector">
      <h3 class="sub-ctx">Experiencias generales del sector</h3>
      ${aviso(`Sensaciones y testimonios de las encuestas de ${t.nombre}; no se refieren a esta calle.`)}
      ${LEYENDA_VALENCIA}${sensaciones(t)}
      ${testimonios.length ? `<p class="sub-dato">Testimonios del sector</p>${grupoExperiencias(testimonios)}` : ""}</section>`;
  }
  return "";
}

function panelIndividual(t, u, nivel, modo = "fijo") {
  const d = CONFIG.niveles.find((n) => n.id === nivel);
  let h = `${estadoNivel(modo)}<span class="etq etq-${nivel}">${d.num} ${d.nombre}</span><h2 class="h2-${nivel}">${esc(d.ind)}</h2><p class="calle-sel">${esc(u.nombre)}</p>`;
  // V11 · Nivel sin información específica: estado gris (sin datos de otra calle). V14: en Superficie y
  //       Sensación se agrega, separado y rotulado, el contexto general del sector.
  if (!nivelesConDatos(t, u)[nivel]) {
    return h + `<div class="sin-datos-panel"><span class="muestra-nivel gris" aria-hidden="true"></span><p class="par">${esc(TEXTOS.niveles.sinDatos)}</p></div>
      <p class="aviso">${esc(TEXTOS.niveles.gris)}</p>${contextoSector(t, nivel)}`;   // V14: contexto del sector
  }
  const empate = u.mixta ? `Empate entre ${catSpan(u.p1)} y ${catSpan(u.p2)}` : "";
  if (nivel === "tono") {
    const titulo = u.mixta ? empate : `Predominio de ${catSpan(u.p1)}`;
    h += `<p class="destacado">${titulo}</p>
      <div class="franja-mixta" role="img" aria-label="${u.mixta ? "Empate de categorías" : CONFIG.categorias[u.p1].nombre}">${(u.mixta ? [u.p1, u.p2] : [u.p1]).map((c) => `<i style="background:${CONFIG.categorias[c].css}"></i>`).join("")}</div>
      <p>El tono resume la categoría de dificultad más frecuente en esta calle.${u.mixta ? " Aquí dos categorías aparecen en igual medida, por eso conserva ambos colores." : ""}</p>
      <ul class="leyenda-panel">${CONFIG.ordenTonos.map((c) => `<li><span class="muestra" style="background:${CONFIG.categorias[c].css}"></span>${CONFIG.categorias[c].nombre}</li>`).join("")}</ul>`;
  } else if (nivel === "cuerpo") {
    const oscuro = ORDEN_OSCURO.find((c) => u.predominio.includes(c));
    h += `<p class="destacado" style="color:${colorTexto(oscuro)}">${u.total} ${plural(u.total, "franja registrada", "franjas registradas")}</p>
      <p class="sub-dato">${u.mixta ? empate : `Predominio de ${catSpan(u.p1)}`}</p>` +
      CONFIG.ordenTonos.map((c) => `<div class="fila-barra" style="--color:${CONFIG.categorias[c].css}"><div><span>${CONFIG.categorias[c].nombre}</span><span>${u.conteo[c]} de ${u.total}</span></div>
        <div class="barra-prop"><i style="width:${(u.conteo[c] / u.total * 100).toFixed(1)}%"></i></div></div>`).join("") +
      `<p class="bloque"><small>El grosor de la capa verde crece con la cantidad de franjas registradas en esta calle. Cada franja es una valoración puesta sobre el módulo; no equivale a una persona.</small></p>`;
  } else if (nivel === "superficie") {
    // V11 · Solo información vinculada explícitamente a esta calle (sección 12 de la corrección):
    //   1) menciones de la calle en las encuestas (lugares de mayor / menor dificultad, columnas H e I);
    //   2) condiciones del entorno de fichas de observación y comentarios que nombran la calle.
    // V14: debajo, en un bloque aparte, los resultados generales del sector (cinco factores de la
    // encuesta, «Sí dificultó» y «No dificultó»), rotulados como tales (contextoSector).
    const m = u.menciones;
    const regs = registrosCalle(t, u).filter((e) => e.superficie.length);
    const lineasMenc = [];
    if (m.menor) lineasMenc.push(`<p class="menc fav"><b>${m.menor}</b> ${plural(m.menor, "persona señaló", "personas señalaron")} esta calle entre los lugares <b>más fáciles</b> de transitar.</p>`);
    if (m.mayor) lineasMenc.push(`<p class="menc des"><b>${m.mayor}</b> ${plural(m.mayor, "persona la señaló", "personas la señalaron")} entre los lugares <b>más difíciles</b> de transitar.</p>`);
    h += `<h3 class="sub">Esta calle en las encuestas</h3>` +
      (lineasMenc.length ? barraDoble(m.mayor, m.menor, `${m.menor} menciones como fácil y ${m.mayor} como difícil`) + lineasMenc.join("")
                         : `<p class="par">Ninguna persona la nombró como lugar fácil o difícil de transitar.</p>`) +
      `<h3 class="sub">Condiciones del entorno en esta calle</h3>` +
      (regs.length ? `<p class="aviso">Registros de las fichas de observación y comentarios que nombran esta calle.</p>${LEYENDA_DOBLE}${condicionesCalle(regs)}
          <h3 class="sub sec">Información complementaria</h3><ul class="obs">${variados(regs.map((e) => ({ ...e, sensacion: e.superficie }))).map((e) =>
            `<li class="${e.valencia}"><span class="obs-iconos">${e.superficie.map(icono).join("")}</span>${esc(e.texto)}</li>`).join("")}</ul>`
                   : `<p class="par">No se registraron condiciones del entorno vinculadas específicamente a esta calle.</p>`) +
      contextoSector(t, "superficie");   // V14
  } else {
    // V11 · Sensación: solo registros vinculados explícitamente a esta calle (fichas con sensaciones y
    // comentarios que la nombran). V14: debajo, en un bloque aparte, las sensaciones y testimonios
    // generales del territorio (favorables, desfavorables y ambivalentes), rotulados como tales.
    const regs = registrosCalle(t, u).filter((e) => e.sensacion.length);
    h += `<h3 class="sub">Cómo se sienten las personas en esta calle</h3>${sensacionesCalle(regs)}
      <p class="aviso">Sensaciones registradas en fichas y comentarios que nombran esta calle.</p>
      <h3 class="sub">Experiencias y comentarios</h3>${grupoExperiencias(regs.map((e) => ({ valencia: e.valencia, sensacion: e.sensacion, texto: e.texto })))}
      ${contextoSector(t, "sensacion", regs.map((e) => e.texto))}`;   // V14
  }
  return h;
}
/* Condiciones de una calle con el mismo formato de pictogramas del sector: por condición, cuántos
   registros indican que dificultó y cuántos que no (favorables). Los ambivalentes se informan aparte. */
function condicionesCalle(regs) {
  const cats = Object.keys(DATOS.superficie_categorias).filter((c) => regs.some((e) => e.superficie.includes(c)));
  return `<div class="aspectos">${cats.map((c) => {
    const l = regs.filter((e) => e.superficie.includes(c));
    const des = l.filter((e) => e.valencia === "desfavorable").length, fav = l.filter((e) => e.valencia === "favorable").length, amb = l.length - des - fav;
    const txt = [des && `<span class="des">${des} ${plural(des, "registro indica", "registros indican")} que dificultó el tránsito.</span>`,
                 fav && `<span class="fav">${fav} ${plural(fav, "registro indica", "registros indican")} que no lo dificultó.</span>`,
                 amb && `<span class="amb">${amb} ${plural(amb, "registro es ambivalente", "registros son ambivalentes")}.</span>`].filter(Boolean).join("");
    return `<div class="aspecto">${icono(c)}<div><b>${nombreSup(c)}</b>${barraDoble(des, fav, `${des} registros indican que dificultó y ${fav} que no dificultó`)}<span class="asp-txt">${txt}</span></div></div>`;
  }).join("")}</div>`;
}
/* Sensaciones de una calle: valencia según el diccionario del proyecto (valencia_emociones); si la
   palabra no figura, se usa la valencia del propio registro (mixta → ambivalente). */
function sensacionesCalle(regs) {
  const V = DATOS.valencia_emociones, cuenta = new Map();
  regs.forEach((e) => e.sensacion.forEach((p) => {
    const v = Object.keys(V).find((k) => V[k].includes(p)) || (e.valencia === "mixta" ? "ambivalente" : e.valencia);
    const k = p + "|" + v; cuenta.set(k, (cuenta.get(k) || 0) + 1);
  }));
  const l = [...cuenta].map(([k, n]) => [...k.split("|"), n]).sort((a, b) => b[2] - a[2]);
  const clase = { favorable: "fav", desfavorable: "des", ambivalente: "amb" }, tope = Math.max(1, ...l.map((x) => x[2]));
  const nDes = l.filter((x) => x[1] === "desfavorable").reduce((a, x) => a + x[2], 0), nFav = l.filter((x) => x[1] === "favorable").reduce((a, x) => a + x[2], 0);
  return `${barraDoble(nDes, nFav, "Proporción de sensaciones desfavorables y favorables registradas en esta calle")}
    <p class="emo emo-conjunto">${l.map(([p, v, n]) => `<span class="palabra ${clase[v]}" title="Sensación ${v}" style="--peso:${(.85 + .45 * n / tope).toFixed(2)}">${esc(mayus(p))}</span>`).join('<span class="sep"> · </span>')}</p>`;
}

/* =========================================================================
   8. ARRANQUE
   ========================================================================= */
async function iniciarVisualizacion() {
  aplicarTiempos();
  enlazarEventos();
  try {
    DATOS = await cargarJSON("datos-publicos", "TRAMAS_DATOS");
    prepararTerritorio(TER.bp, DATOS.territorios.bp);
    prepararTerritorio(TER.ba, DATOS.territorios.ba);
  } catch (err) {
    const a = $("#estado-anuncio");
    a.className = "indicacion";
    a.style.cssText = "position:absolute;left:2rem;top:2rem;max-width:40rem";
    a.textContent = "No se pudieron cargar los datos. Abre el proyecto con un servidor local (por ejemplo, Live Server en Visual Studio Code).";
    console.error(err);
    return;
  }
  // visualizacion.html#territorios abre directamente la selección de territorios
  if (location.hash === "#territorios") S = { ...S, vista: "separadas" };
  iniciarConstruccion();            // V11: la trama total se construye por tandas al entrar
  construirTrama(TER.bp);
  construirTrama(TER.ba);
  render();
  window.TRAMAS = { get estado() { return { ...S, ...E }; }, ir, atras, aSeleccion, explotar, TER, CONFIG };   // ayuda para pruebas
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.body.dataset.pagina === "estudio") iniciarEstudio();
  else iniciarVisualizacion();
});
