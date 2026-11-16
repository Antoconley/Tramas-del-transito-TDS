/* Copia generada de data/datos-publicos.json por tools/procesar_datos.py. No editar a mano. */
window.TRAMAS_DATOS = {
 "version": "V4",
 "generado_con": "tools/procesar_datos.py",
 "fuentes": {
  "codificacion": "codificacion modelo barrio puerto (1).xlsx · hojas «02 Franjas detalle» y «03 Resumen T01-T14»",
  "fichas": "Grupo 3 (1).xlsx · todas las hojas (ver data/trazabilidad_registros.csv)"
 },
 "nota_geometria": "Las posiciones de franjas son una representación gráfica abstracta del módulo, no coordenadas geográficas.",
 "categorias": {
  "facil": {
   "color_excel": "verde",
   "nombre": "Tránsito fácil"
  },
  "medio": {
   "color_excel": "amarillo",
   "nombre": "Tránsito medio"
  },
  "dificil": {
   "color_excel": "rojo",
   "nombre": "Tránsito difícil"
  }
 },
 "superficie_categorias": {
  "estado": "Estado de calles y veredas",
  "cruces": "Cruces y orientación",
  "ruido": "Ruido",
  "iluminacion": "Iluminación",
  "descanso": "Espacios de descanso",
  "otro": "Otro aspecto"
 },
 "totales": {
  "general": 165,
  "verde": 53,
  "amarillo": 46,
  "rojo": 66,
  "ubicadas": 162,
  "pendientes": {
   "total": 3,
   "verde": 2,
   "amarillo": 1,
   "rojo": 0,
   "filas_excel": [
    94,
    95
   ],
   "motivo": "T12: «Sin calle indicada». No se asignan a ninguna calle."
  },
  "tandas": [
   "T01",
   "T02",
   "T03",
   "T04",
   "T05",
   "T06",
   "T07",
   "T08",
   "T09",
   "T10",
   "T11",
   "T12",
   "T13",
   "T14"
  ],
  "unidades": 21
 },
 "verificacion": {
  "total 165": true,
  "ubicadas 162": true,
  "pendientes 3 (T12)": true,
  "verde 53": true,
  "amarillo 46": true,
  "rojo 66": true,
  "Cochrane (1, 7, 20)": true,
  "Blanco (1, 7, 15)": true,
  "Errázuriz (11, 8, 2)": true,
  "Sotomayor 1 (2, 2, 1)": true,
  "Sotomayor 1 predominancia mixta": true
 },
 "franjas": [
  {
   "id": "M001",
   "fila": 5,
   "tanda": "T01",
   "unidad": "se",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    42,
    97
   ]
  },
  {
   "id": "M002",
   "fila": 6,
   "tanda": "T01",
   "unidad": "co",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M003",
   "fila": 7,
   "tanda": "T01",
   "unidad": "bl",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M004",
   "fila": 8,
   "tanda": "T01",
   "unidad": "s2",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M005",
   "fila": 9,
   "tanda": "T02",
   "unidad": "se",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    42,
    97
   ]
  },
  {
   "id": "M006",
   "fila": 10,
   "tanda": "T02",
   "unidad": "ps",
   "lado": "Abarca ambos sectores",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    42
   ]
  },
  {
   "id": "M007",
   "fila": 11,
   "tanda": "T02",
   "unidad": "co",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 2,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M008",
   "fila": 12,
   "tanda": "T02",
   "unidad": "co",
   "lado": "Izquierda",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M009",
   "fila": 13,
   "tanda": "T02",
   "unidad": "bl",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M010",
   "fila": 14,
   "tanda": "T02",
   "unidad": "er",
   "lado": "Ambos lados",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    97
   ]
  },
  {
   "id": "M011",
   "fila": 15,
   "tanda": "T02",
   "unidad": "s2",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M012",
   "fila": 16,
   "tanda": "T03",
   "unidad": "se",
   "lado": "No indicado",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    42,
    97
   ]
  },
  {
   "id": "M013",
   "fila": 17,
   "tanda": "T03",
   "unidad": "co",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M014",
   "fila": 18,
   "tanda": "T03",
   "unidad": "bl",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M015",
   "fila": 19,
   "tanda": "T03",
   "unidad": "cl",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M016",
   "fila": 20,
   "tanda": "T03",
   "unidad": "ec",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M017",
   "fila": 21,
   "tanda": "T04",
   "unidad": "se",
   "lado": "No indicado",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    42,
    97
   ]
  },
  {
   "id": "M018",
   "fila": 22,
   "tanda": "T04",
   "unidad": "co",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M019",
   "fila": 23,
   "tanda": "T04",
   "unidad": "co",
   "lado": "Izquierda",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M020",
   "fila": 24,
   "tanda": "T04",
   "unidad": "bl",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M021",
   "fila": 25,
   "tanda": "T04",
   "unidad": "s1",
   "lado": "No indicado",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M022",
   "fila": 26,
   "tanda": "T04",
   "unidad": "s2",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M023",
   "fila": 27,
   "tanda": "T04",
   "unidad": "cl",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M024",
   "fila": 28,
   "tanda": "T04",
   "unidad": "ec",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M025",
   "fila": 29,
   "tanda": "T05",
   "unidad": "se",
   "lado": "No indicado",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    42,
    97
   ]
  },
  {
   "id": "M026",
   "fila": 30,
   "tanda": "T05",
   "unidad": "co",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M027",
   "fila": 31,
   "tanda": "T05",
   "unidad": "bl",
   "lado": "Derecha",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M028",
   "fila": 32,
   "tanda": "T05",
   "unidad": "s1",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M029",
   "fila": 33,
   "tanda": "T05",
   "unidad": "go",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M030",
   "fila": 34,
   "tanda": "T05",
   "unidad": "cl",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M031",
   "fila": 35,
   "tanda": "T05",
   "unidad": "iv",
   "lado": "Entre ejes",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M032",
   "fila": 36,
   "tanda": "T06",
   "unidad": "ps",
   "lado": "Abarca ambos sectores",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    42
   ]
  },
  {
   "id": "M033",
   "fila": 37,
   "tanda": "T06",
   "unidad": "co",
   "lado": "Ambos lados",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    97
   ]
  },
  {
   "id": "M034",
   "fila": 38,
   "tanda": "T06",
   "unidad": "ih",
   "lado": "Izquierda",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M035",
   "fila": 39,
   "tanda": "T06",
   "unidad": "bl",
   "lado": "Izquierda",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M036",
   "fila": 40,
   "tanda": "T06",
   "unidad": "er",
   "lado": "Ambos lados",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    97
   ]
  },
  {
   "id": "M037",
   "fila": 41,
   "tanda": "T07",
   "unidad": "prs",
   "lado": "Izquierda",
   "cat": "facil",
   "n": 2,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M038",
   "fila": 42,
   "tanda": "T07",
   "unidad": "prs",
   "lado": "Derecha",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M039",
   "fila": 43,
   "tanda": "T07",
   "unidad": "co",
   "lado": "Izquierda",
   "cat": "medio",
   "n": 2,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M040",
   "fila": 44,
   "tanda": "T07",
   "unidad": "bl",
   "lado": "Izquierda",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M041",
   "fila": 45,
   "tanda": "T07",
   "unidad": "er",
   "lado": "Izquierda",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M042",
   "fila": 46,
   "tanda": "T07",
   "unidad": "er",
   "lado": "Izquierda",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M043",
   "fila": 47,
   "tanda": "T07",
   "unidad": "cl",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M044",
   "fila": 48,
   "tanda": "T07",
   "unidad": "ec",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M045",
   "fila": 49,
   "tanda": "T08",
   "unidad": "ps",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    42
   ]
  },
  {
   "id": "M046",
   "fila": 50,
   "tanda": "T08",
   "unidad": "ps",
   "lado": "No indicado",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    42
   ]
  },
  {
   "id": "M047",
   "fila": 51,
   "tanda": "T08",
   "unidad": "se",
   "lado": "No indicado",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    42,
    97
   ]
  },
  {
   "id": "M048",
   "fila": 52,
   "tanda": "T08",
   "unidad": "co",
   "lado": "Ambos lados",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    97
   ]
  },
  {
   "id": "M049",
   "fila": 53,
   "tanda": "T08",
   "unidad": "bl",
   "lado": "Izquierda",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M050",
   "fila": 54,
   "tanda": "T08",
   "unidad": "bl",
   "lado": "Izquierda",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M051",
   "fila": 55,
   "tanda": "T08",
   "unidad": "bl",
   "lado": "Derecha",
   "cat": "medio",
   "n": 2,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M052",
   "fila": 56,
   "tanda": "T08",
   "unidad": "cl",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M053",
   "fila": 57,
   "tanda": "T09",
   "unidad": "er",
   "lado": "Izquierda",
   "cat": "facil",
   "n": 3,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M054",
   "fila": 58,
   "tanda": "T09",
   "unidad": "er",
   "lado": "Izquierda",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M055",
   "fila": 59,
   "tanda": "T09",
   "unidad": "bl",
   "lado": "Izquierda",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M056",
   "fila": 60,
   "tanda": "T09",
   "unidad": "bl",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M057",
   "fila": 61,
   "tanda": "T09",
   "unidad": "bl",
   "lado": "Derecha",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M058",
   "fila": 62,
   "tanda": "T09",
   "unidad": "i12",
   "lado": "Entre ejes",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M059",
   "fila": 63,
   "tanda": "T09",
   "unidad": "s2",
   "lado": "No indicado",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M060",
   "fila": 64,
   "tanda": "T09",
   "unidad": "mu",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M061",
   "fila": 65,
   "tanda": "T09",
   "unidad": "go",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M062",
   "fila": 66,
   "tanda": "T10",
   "unidad": "ps",
   "lado": "No indicado",
   "cat": "facil",
   "n": 2,
   "estado": "ubicada",
   "ext": [
    3,
    42
   ]
  },
  {
   "id": "M063",
   "fila": 67,
   "tanda": "T10",
   "unidad": "se",
   "lado": "No indicado",
   "cat": "facil",
   "n": 2,
   "estado": "ubicada",
   "ext": [
    42,
    97
   ]
  },
  {
   "id": "M064",
   "fila": 68,
   "tanda": "T10",
   "unidad": "se",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    42,
    97
   ]
  },
  {
   "id": "M065",
   "fila": 69,
   "tanda": "T10",
   "unidad": "co",
   "lado": "Izquierda",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M066",
   "fila": 70,
   "tanda": "T10",
   "unidad": "co",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M067",
   "fila": 71,
   "tanda": "T10",
   "unidad": "bl",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M068",
   "fila": 72,
   "tanda": "T10",
   "unidad": "er",
   "lado": "Derecha",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M069",
   "fila": 73,
   "tanda": "T10",
   "unidad": "izq",
   "lado": "Izquierda",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M070",
   "fila": 74,
   "tanda": "T10",
   "unidad": "s1",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M071",
   "fila": 75,
   "tanda": "T10",
   "unidad": "cl",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M072",
   "fila": 76,
   "tanda": "T10",
   "unidad": "ec",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M073",
   "fila": 77,
   "tanda": "T10",
   "unidad": "ec",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M074",
   "fila": 78,
   "tanda": "T11",
   "unidad": "ps",
   "lado": "No indicado",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    42
   ]
  },
  {
   "id": "M075",
   "fila": 79,
   "tanda": "T11",
   "unidad": "se",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    42,
    97
   ]
  },
  {
   "id": "M076",
   "fila": 80,
   "tanda": "T11",
   "unidad": "isoc",
   "lado": "Izquierda",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    42
   ]
  },
  {
   "id": "M077",
   "fila": 81,
   "tanda": "T11",
   "unidad": "co",
   "lado": "Izquierda",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M078",
   "fila": 82,
   "tanda": "T11",
   "unidad": "co",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M079",
   "fila": 83,
   "tanda": "T11",
   "unidad": "co",
   "lado": "Derecha",
   "cat": "medio",
   "n": 2,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M080",
   "fila": 84,
   "tanda": "T11",
   "unidad": "ih",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M081",
   "fila": 85,
   "tanda": "T11",
   "unidad": "bl",
   "lado": "Izquierda",
   "cat": "dificil",
   "n": 2,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M082",
   "fila": 86,
   "tanda": "T11",
   "unidad": "bl",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 2,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M083",
   "fila": 87,
   "tanda": "T11",
   "unidad": "er",
   "lado": "No indicado",
   "cat": "facil",
   "n": 2,
   "estado": "ubicada",
   "ext": [
    3,
    97
   ]
  },
  {
   "id": "M084",
   "fila": 88,
   "tanda": "T11",
   "unidad": "er",
   "lado": "Derecha",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M085",
   "fila": 89,
   "tanda": "T11",
   "unidad": "s1",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M086",
   "fila": 90,
   "tanda": "T11",
   "unidad": "i12",
   "lado": "Entre ejes",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M087",
   "fila": 91,
   "tanda": "T11",
   "unidad": "i2m",
   "lado": "Entre ejes",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M088",
   "fila": 92,
   "tanda": "T11",
   "unidad": "pe",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M089",
   "fila": 93,
   "tanda": "T11",
   "unidad": "cl",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M090",
   "fila": 94,
   "tanda": "T12",
   "unidad": null,
   "lado": "Izquierda",
   "cat": "facil",
   "n": 2,
   "estado": "pendiente",
   "ext": null
  },
  {
   "id": "M091",
   "fila": 95,
   "tanda": "T12",
   "unidad": null,
   "lado": "Derecha",
   "cat": "medio",
   "n": 1,
   "estado": "pendiente",
   "ext": null
  },
  {
   "id": "M092",
   "fila": 96,
   "tanda": "T12",
   "unidad": "co",
   "lado": "Izquierda",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M093",
   "fila": 97,
   "tanda": "T12",
   "unidad": "co",
   "lado": "Izquierda",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M094",
   "fila": 98,
   "tanda": "T12",
   "unidad": "co",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M095",
   "fila": 99,
   "tanda": "T12",
   "unidad": "co",
   "lado": "Derecha",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M096",
   "fila": 100,
   "tanda": "T12",
   "unidad": "ih",
   "lado": "Izquierda",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M097",
   "fila": 101,
   "tanda": "T12",
   "unidad": "ih",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M098",
   "fila": 102,
   "tanda": "T12",
   "unidad": "bl",
   "lado": "Derecha",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M099",
   "fila": 103,
   "tanda": "T12",
   "unidad": "bl",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M100",
   "fila": 104,
   "tanda": "T12",
   "unidad": "er",
   "lado": "Izquierda",
   "cat": "facil",
   "n": 2,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M101",
   "fila": 105,
   "tanda": "T12",
   "unidad": "er",
   "lado": "Derecha",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M102",
   "fila": 106,
   "tanda": "T12",
   "unidad": "s1",
   "lado": "No indicado",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M103",
   "fila": 107,
   "tanda": "T12",
   "unidad": "i12",
   "lado": "Entre ejes",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M104",
   "fila": 108,
   "tanda": "T12",
   "unidad": "s2",
   "lado": "No indicado",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M105",
   "fila": 109,
   "tanda": "T12",
   "unidad": "i2m",
   "lado": "Entre ejes",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M106",
   "fila": 110,
   "tanda": "T12",
   "unidad": "pe",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M107",
   "fila": 111,
   "tanda": "T12",
   "unidad": "cl",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M108",
   "fila": 112,
   "tanda": "T13",
   "unidad": "ps",
   "lado": "No indicado",
   "cat": "medio",
   "n": 2,
   "estado": "ubicada",
   "ext": [
    3,
    42
   ]
  },
  {
   "id": "M109",
   "fila": 113,
   "tanda": "T13",
   "unidad": "se",
   "lado": "No indicado",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    42,
    97
   ]
  },
  {
   "id": "M110",
   "fila": 114,
   "tanda": "T13",
   "unidad": "se",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    42,
    97
   ]
  },
  {
   "id": "M111",
   "fila": 115,
   "tanda": "T13",
   "unidad": "isc",
   "lado": "Entre ejes",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    42,
    97
   ]
  },
  {
   "id": "M112",
   "fila": 116,
   "tanda": "T13",
   "unidad": "co",
   "lado": "Izquierda",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M113",
   "fila": 117,
   "tanda": "T13",
   "unidad": "co",
   "lado": "Izquierda",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M114",
   "fila": 118,
   "tanda": "T13",
   "unidad": "co",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M115",
   "fila": 119,
   "tanda": "T13",
   "unidad": "ih",
   "lado": "Izquierda",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M116",
   "fila": 120,
   "tanda": "T13",
   "unidad": "bl",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M117",
   "fila": 121,
   "tanda": "T13",
   "unidad": "bl",
   "lado": "Derecha",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M118",
   "fila": 122,
   "tanda": "T13",
   "unidad": "er",
   "lado": "Izquierda",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M119",
   "fila": 123,
   "tanda": "T13",
   "unidad": "er",
   "lado": "Derecha",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M120",
   "fila": 124,
   "tanda": "T13",
   "unidad": "er",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M121",
   "fila": 125,
   "tanda": "T13",
   "unidad": "izq",
   "lado": "Izquierda",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M122",
   "fila": 126,
   "tanda": "T13",
   "unidad": "i12",
   "lado": "Entre ejes",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M123",
   "fila": 127,
   "tanda": "T13",
   "unidad": "s2",
   "lado": "No indicado",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M124",
   "fila": 128,
   "tanda": "T13",
   "unidad": "i2m",
   "lado": "Entre ejes",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M125",
   "fila": 129,
   "tanda": "T13",
   "unidad": "mu",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M126",
   "fila": 130,
   "tanda": "T13",
   "unidad": "go",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M127",
   "fila": 131,
   "tanda": "T13",
   "unidad": "cl",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M128",
   "fila": 132,
   "tanda": "T14",
   "unidad": "ps",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    42
   ]
  },
  {
   "id": "M129",
   "fila": 133,
   "tanda": "T14",
   "unidad": "se",
   "lado": "No indicado",
   "cat": "facil",
   "n": 2,
   "estado": "ubicada",
   "ext": [
    42,
    97
   ]
  },
  {
   "id": "M130",
   "fila": 134,
   "tanda": "T14",
   "unidad": "isc",
   "lado": "Entre ejes",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    42,
    97
   ]
  },
  {
   "id": "M131",
   "fila": 135,
   "tanda": "T14",
   "unidad": "co",
   "lado": "Izquierda",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M132",
   "fila": 136,
   "tanda": "T14",
   "unidad": "co",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 2,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M133",
   "fila": 137,
   "tanda": "T14",
   "unidad": "ih",
   "lado": "Izquierda",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M134",
   "fila": 138,
   "tanda": "T14",
   "unidad": "ibe",
   "lado": "Izquierda",
   "cat": "facil",
   "n": 2,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M135",
   "fila": 139,
   "tanda": "T14",
   "unidad": "ibe",
   "lado": "Derecha",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M136",
   "fila": 140,
   "tanda": "T14",
   "unidad": "er",
   "lado": "Izquierda",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    3,
    50
   ]
  },
  {
   "id": "M137",
   "fila": 141,
   "tanda": "T14",
   "unidad": "er",
   "lado": "Derecha",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M138",
   "fila": 142,
   "tanda": "T14",
   "unidad": "er",
   "lado": "Derecha",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    50,
    97
   ]
  },
  {
   "id": "M139",
   "fila": 143,
   "tanda": "T14",
   "unidad": "i12",
   "lado": "Entre ejes",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M140",
   "fila": 144,
   "tanda": "T14",
   "unidad": "s2",
   "lado": "No indicado",
   "cat": "facil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M141",
   "fila": 145,
   "tanda": "T14",
   "unidad": "s2",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M142",
   "fila": 146,
   "tanda": "T14",
   "unidad": "i2m",
   "lado": "Entre ejes",
   "cat": "facil",
   "n": 2,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M143",
   "fila": 147,
   "tanda": "T14",
   "unidad": "go",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M144",
   "fila": 148,
   "tanda": "T14",
   "unidad": "pe",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M145",
   "fila": 149,
   "tanda": "T14",
   "unidad": "cl",
   "lado": "No indicado",
   "cat": "medio",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  },
  {
   "id": "M146",
   "fila": 150,
   "tanda": "T14",
   "unidad": "ec",
   "lado": "No indicado",
   "cat": "dificil",
   "n": 1,
   "estado": "ubicada",
   "ext": [
    4,
    96
   ]
  }
 ],
 "unidades": [
  {
   "id": "prs",
   "nombre": "Prat, Sotomayor y Serrano",
   "etiqueta": "Prat · Sotomayor · Serrano",
   "tipo": "sector",
   "eje": "h",
   "pos": 7.5,
   "ext": [
    3,
    97
   ],
   "conteo": {
    "facil": 3,
    "medio": 0,
    "dificil": 0
   },
   "total": 3,
   "predominio": [
    "facil"
   ],
   "mixta": false,
   "tandas": [
    "T07"
   ],
   "filas_excel": [
    41,
    42
   ],
   "fichas": {
    "total": 0,
    "por_categoria": {}
   },
   "encuestas": {
    "personas": 0,
    "por_categoria": {
     "estado": 0,
     "cruces": 0,
     "ruido": 0,
     "iluminacion": 0,
     "descanso": 0,
     "otro": 0
    },
    "via_unica": 0,
    "via_mencion": 0
   },
   "capas": [
    "tono",
    "cuerpo"
   ]
  },
  {
   "id": "ps",
   "nombre": "Prat y Sotomayor",
   "etiqueta": "Prat y Sotomayor",
   "tipo": "sector",
   "eje": "h",
   "pos": 14.5,
   "ext": [
    3,
    42
   ],
   "conteo": {
    "facil": 6,
    "medio": 4,
    "dificil": 0
   },
   "total": 10,
   "predominio": [
    "facil"
   ],
   "mixta": false,
   "tandas": [
    "T02",
    "T06",
    "T08",
    "T10",
    "T11",
    "T13",
    "T14"
   ],
   "filas_excel": [
    10,
    36,
    49,
    50,
    66,
    78,
    112,
    132
   ],
   "fichas": {
    "total": 2,
    "por_categoria": {
     "estado": 2
    }
   },
   "encuestas": {
    "personas": 0,
    "por_categoria": {
     "estado": 0,
     "cruces": 0,
     "ruido": 0,
     "iluminacion": 0,
     "descanso": 0,
     "otro": 0
    },
    "via_unica": 0,
    "via_mencion": 0
   },
   "capas": [
    "tono",
    "cuerpo",
    "superficie"
   ]
  },
  {
   "id": "se",
   "nombre": "Serrano",
   "etiqueta": "Serrano",
   "tipo": "calle",
   "eje": "h",
   "pos": 14.5,
   "ext": [
    42,
    97
   ],
   "conteo": {
    "facil": 9,
    "medio": 5,
    "dificil": 0
   },
   "total": 14,
   "predominio": [
    "facil"
   ],
   "mixta": false,
   "tandas": [
    "T01",
    "T02",
    "T03",
    "T04",
    "T05",
    "T08",
    "T10",
    "T11",
    "T13",
    "T14"
   ],
   "filas_excel": [
    5,
    9,
    16,
    21,
    29,
    51,
    67,
    68,
    79,
    113,
    114,
    133
   ],
   "fichas": {
    "total": 14,
    "por_categoria": {
     "otro": 5,
     "cruces": 4,
     "estado": 3,
     "ruido": 1
    }
   },
   "encuestas": {
    "personas": 3,
    "por_categoria": {
     "estado": 0,
     "cruces": 0,
     "ruido": 0,
     "iluminacion": 0,
     "descanso": 0,
     "otro": 0
    },
    "via_unica": 0,
    "via_mencion": 3
   },
   "capas": [
    "tono",
    "cuerpo",
    "superficie",
    "sensacion"
   ]
  },
  {
   "id": "isc",
   "nombre": "Entre Serrano y Cochrane",
   "etiqueta": "entre Serrano y Cochrane",
   "tipo": "intertramo",
   "eje": "h",
   "pos": 25.5,
   "ext": [
    42,
    97
   ],
   "conteo": {
    "facil": 2,
    "medio": 0,
    "dificil": 0
   },
   "total": 2,
   "predominio": [
    "facil"
   ],
   "mixta": false,
   "tandas": [
    "T13",
    "T14"
   ],
   "filas_excel": [
    115,
    134
   ],
   "fichas": {
    "total": 0,
    "por_categoria": {}
   },
   "encuestas": {
    "personas": 0,
    "por_categoria": {
     "estado": 0,
     "cruces": 0,
     "ruido": 0,
     "iluminacion": 0,
     "descanso": 0,
     "otro": 0
    },
    "via_unica": 0,
    "via_mencion": 0
   },
   "capas": [
    "tono",
    "cuerpo"
   ]
  },
  {
   "id": "isoc",
   "nombre": "Entre Sotomayor y Cochrane",
   "etiqueta": "entre Sotomayor y Cochrane",
   "tipo": "intertramo",
   "eje": "h",
   "pos": 25.5,
   "ext": [
    3,
    42
   ],
   "conteo": {
    "facil": 1,
    "medio": 0,
    "dificil": 0
   },
   "total": 1,
   "predominio": [
    "facil"
   ],
   "mixta": false,
   "tandas": [
    "T11"
   ],
   "filas_excel": [
    80
   ],
   "fichas": {
    "total": 0,
    "por_categoria": {}
   },
   "encuestas": {
    "personas": 0,
    "por_categoria": {
     "estado": 0,
     "cruces": 0,
     "ruido": 0,
     "iluminacion": 0,
     "descanso": 0,
     "otro": 0
    },
    "via_unica": 0,
    "via_mencion": 0
   },
   "capas": [
    "tono",
    "cuerpo"
   ]
  },
  {
   "id": "co",
   "nombre": "Cochrane",
   "etiqueta": "Cochrane",
   "tipo": "calle",
   "eje": "h",
   "pos": 38,
   "ext": [
    3,
    97
   ],
   "conteo": {
    "facil": 1,
    "medio": 7,
    "dificil": 20
   },
   "total": 28,
   "predominio": [
    "dificil"
   ],
   "mixta": false,
   "tandas": [
    "T01",
    "T02",
    "T03",
    "T04",
    "T05",
    "T06",
    "T07",
    "T08",
    "T10",
    "T11",
    "T12",
    "T13",
    "T14"
   ],
   "filas_excel": [
    6,
    11,
    12,
    17,
    22,
    23,
    30,
    37,
    43,
    52,
    69,
    70,
    81,
    82,
    83,
    96,
    97,
    98,
    99,
    116,
    117,
    118,
    135,
    136
   ],
   "fichas": {
    "total": 15,
    "por_categoria": {
     "estado": 8,
     "cruces": 6,
     "otro": 3,
     "ruido": 5,
     "descanso": 1
    }
   },
   "encuestas": {
    "personas": 13,
    "por_categoria": {
     "estado": 8,
     "cruces": 3,
     "ruido": 4,
     "iluminacion": 2,
     "descanso": 2,
     "otro": 2
    },
    "via_unica": 12,
    "via_mencion": 4
   },
   "capas": [
    "tono",
    "cuerpo",
    "superficie",
    "sensacion"
   ]
  },
  {
   "id": "ih",
   "nombre": "Entre Cochrane y Blanco",
   "etiqueta": "entre Cochrane y Blanco",
   "tipo": "intertramo",
   "eje": "h",
   "pos": 52,
   "ext": [
    3,
    97
   ],
   "conteo": {
    "facil": 0,
    "medio": 0,
    "dificil": 6
   },
   "total": 6,
   "predominio": [
    "dificil"
   ],
   "mixta": false,
   "tandas": [
    "T06",
    "T11",
    "T12",
    "T13",
    "T14"
   ],
   "filas_excel": [
    38,
    84,
    100,
    101,
    119,
    137
   ],
   "fichas": {
    "total": 0,
    "por_categoria": {}
   },
   "encuestas": {
    "personas": 0,
    "por_categoria": {
     "estado": 0,
     "cruces": 0,
     "ruido": 0,
     "iluminacion": 0,
     "descanso": 0,
     "otro": 0
    },
    "via_unica": 0,
    "via_mencion": 0
   },
   "capas": [
    "tono",
    "cuerpo"
   ]
  },
  {
   "id": "bl",
   "nombre": "Blanco",
   "etiqueta": "Blanco",
   "tipo": "calle",
   "eje": "h",
   "pos": 66,
   "ext": [
    3,
    97
   ],
   "conteo": {
    "facil": 1,
    "medio": 7,
    "dificil": 15
   },
   "total": 23,
   "predominio": [
    "dificil"
   ],
   "mixta": false,
   "tandas": [
    "T01",
    "T02",
    "T03",
    "T04",
    "T05",
    "T06",
    "T07",
    "T08",
    "T09",
    "T10",
    "T11",
    "T12",
    "T13"
   ],
   "filas_excel": [
    7,
    13,
    18,
    24,
    31,
    39,
    44,
    53,
    54,
    55,
    59,
    60,
    61,
    71,
    85,
    86,
    102,
    103,
    120,
    121
   ],
   "fichas": {
    "total": 11,
    "por_categoria": {
     "estado": 7,
     "cruces": 3,
     "otro": 2,
     "ruido": 4
    }
   },
   "encuestas": {
    "personas": 10,
    "por_categoria": {
     "estado": 6,
     "cruces": 3,
     "ruido": 1,
     "iluminacion": 3,
     "descanso": 3,
     "otro": 0
    },
    "via_unica": 7,
    "via_mencion": 5
   },
   "capas": [
    "tono",
    "cuerpo",
    "superficie",
    "sensacion"
   ]
  },
  {
   "id": "ibe",
   "nombre": "Entre Blanco y Errázuriz",
   "etiqueta": "entre Blanco y Errázuriz",
   "tipo": "intertramo",
   "eje": "h",
   "pos": 78,
   "ext": [
    3,
    97
   ],
   "conteo": {
    "facil": 2,
    "medio": 1,
    "dificil": 0
   },
   "total": 3,
   "predominio": [
    "facil"
   ],
   "mixta": false,
   "tandas": [
    "T14"
   ],
   "filas_excel": [
    138,
    139
   ],
   "fichas": {
    "total": 0,
    "por_categoria": {}
   },
   "encuestas": {
    "personas": 0,
    "por_categoria": {
     "estado": 0,
     "cruces": 0,
     "ruido": 0,
     "iluminacion": 0,
     "descanso": 0,
     "otro": 0
    },
    "via_unica": 0,
    "via_mencion": 0
   },
   "capas": [
    "tono",
    "cuerpo"
   ]
  },
  {
   "id": "er",
   "nombre": "Errázuriz",
   "etiqueta": "Errázuriz",
   "tipo": "calle",
   "eje": "h",
   "pos": 90,
   "ext": [
    3,
    97
   ],
   "conteo": {
    "facil": 11,
    "medio": 8,
    "dificil": 2
   },
   "total": 21,
   "predominio": [
    "facil"
   ],
   "mixta": false,
   "tandas": [
    "T02",
    "T06",
    "T07",
    "T09",
    "T10",
    "T11",
    "T12",
    "T13",
    "T14"
   ],
   "filas_excel": [
    14,
    40,
    45,
    46,
    57,
    58,
    72,
    87,
    88,
    104,
    105,
    122,
    123,
    124,
    140,
    141,
    142
   ],
   "fichas": {
    "total": 8,
    "por_categoria": {
     "estado": 3,
     "otro": 1,
     "descanso": 1,
     "cruces": 4,
     "ruido": 2
    }
   },
   "encuestas": {
    "personas": 0,
    "por_categoria": {
     "estado": 0,
     "cruces": 0,
     "ruido": 0,
     "iluminacion": 0,
     "descanso": 0,
     "otro": 0
    },
    "via_unica": 0,
    "via_mencion": 0
   },
   "capas": [
    "tono",
    "cuerpo",
    "superficie",
    "sensacion"
   ]
  },
  {
   "id": "izq",
   "nombre": "A la izquierda de Sotomayor 1",
   "etiqueta": "izq. de Sotomayor 1",
   "tipo": "intertramo",
   "eje": "v",
   "pos": 8,
   "ext": [
    4,
    96
   ],
   "conteo": {
    "facil": 1,
    "medio": 0,
    "dificil": 1
   },
   "total": 2,
   "predominio": [
    "facil",
    "dificil"
   ],
   "mixta": true,
   "tandas": [
    "T10",
    "T13"
   ],
   "filas_excel": [
    73,
    125
   ],
   "fichas": {
    "total": 0,
    "por_categoria": {}
   },
   "encuestas": {
    "personas": 0,
    "por_categoria": {
     "estado": 0,
     "cruces": 0,
     "ruido": 0,
     "iluminacion": 0,
     "descanso": 0,
     "otro": 0
    },
    "via_unica": 0,
    "via_mencion": 0
   },
   "capas": [
    "tono",
    "cuerpo"
   ]
  },
  {
   "id": "s1",
   "nombre": "Sotomayor 1",
   "etiqueta": "Sotomayor 1",
   "tipo": "calle",
   "eje": "v",
   "pos": 16.5,
   "ext": [
    4,
    96
   ],
   "conteo": {
    "facil": 2,
    "medio": 2,
    "dificil": 1
   },
   "total": 5,
   "predominio": [
    "facil",
    "medio"
   ],
   "mixta": true,
   "tandas": [
    "T04",
    "T05",
    "T10",
    "T11",
    "T12"
   ],
   "filas_excel": [
    25,
    32,
    74,
    89,
    106
   ],
   "fichas": {
    "total": 0,
    "por_categoria": {}
   },
   "encuestas": {
    "personas": 0,
    "por_categoria": {
     "estado": 0,
     "cruces": 0,
     "ruido": 0,
     "iluminacion": 0,
     "descanso": 0,
     "otro": 0
    },
    "via_unica": 0,
    "via_mencion": 0
   },
   "capas": [
    "tono",
    "cuerpo"
   ]
  },
  {
   "id": "i12",
   "nombre": "Entre Sotomayor 1 y 2",
   "etiqueta": "entre Sotomayor 1 y 2",
   "tipo": "intertramo",
   "eje": "v",
   "pos": 26,
   "ext": [
    4,
    96
   ],
   "conteo": {
    "facil": 4,
    "medio": 0,
    "dificil": 1
   },
   "total": 5,
   "predominio": [
    "facil"
   ],
   "mixta": false,
   "tandas": [
    "T09",
    "T11",
    "T12",
    "T13",
    "T14"
   ],
   "filas_excel": [
    62,
    90,
    107,
    126,
    143
   ],
   "fichas": {
    "total": 0,
    "por_categoria": {}
   },
   "encuestas": {
    "personas": 0,
    "por_categoria": {
     "estado": 0,
     "cruces": 0,
     "ruido": 0,
     "iluminacion": 0,
     "descanso": 0,
     "otro": 0
    },
    "via_unica": 0,
    "via_mencion": 0
   },
   "capas": [
    "tono",
    "cuerpo"
   ]
  },
  {
   "id": "s2",
   "nombre": "Sotomayor 2",
   "etiqueta": "Sotomayor 2",
   "tipo": "calle",
   "eje": "v",
   "pos": 35.7,
   "ext": [
    4,
    96
   ],
   "conteo": {
    "facil": 4,
    "medio": 3,
    "dificil": 1
   },
   "total": 8,
   "predominio": [
    "facil"
   ],
   "mixta": false,
   "tandas": [
    "T01",
    "T02",
    "T04",
    "T09",
    "T12",
    "T13",
    "T14"
   ],
   "filas_excel": [
    8,
    15,
    26,
    63,
    108,
    127,
    144,
    145
   ],
   "fichas": {
    "total": 0,
    "por_categoria": {}
   },
   "encuestas": {
    "personas": 0,
    "por_categoria": {
     "estado": 0,
     "cruces": 0,
     "ruido": 0,
     "iluminacion": 0,
     "descanso": 0,
     "otro": 0
    },
    "via_unica": 0,
    "via_mencion": 0
   },
   "capas": [
    "tono",
    "cuerpo"
   ]
  },
  {
   "id": "i2m",
   "nombre": "Entre Sotomayor 2 y Almirante Muñoz",
   "etiqueta": "entre Sotomayor 2 y Muñoz",
   "tipo": "intertramo",
   "eje": "v",
   "pos": 45,
   "ext": [
    4,
    96
   ],
   "conteo": {
    "facil": 3,
    "medio": 0,
    "dificil": 2
   },
   "total": 5,
   "predominio": [
    "facil"
   ],
   "mixta": false,
   "tandas": [
    "T11",
    "T12",
    "T13",
    "T14"
   ],
   "filas_excel": [
    91,
    109,
    128,
    146
   ],
   "fichas": {
    "total": 0,
    "por_categoria": {}
   },
   "encuestas": {
    "personas": 0,
    "por_categoria": {
     "estado": 0,
     "cruces": 0,
     "ruido": 0,
     "iluminacion": 0,
     "descanso": 0,
     "otro": 0
    },
    "via_unica": 0,
    "via_mencion": 0
   },
   "capas": [
    "tono",
    "cuerpo"
   ]
  },
  {
   "id": "iv",
   "nombre": "Entre Sotomayor y Almirante Goñi",
   "etiqueta": "entre Sotomayor y Goñi",
   "tipo": "intertramo",
   "eje": "v",
   "pos": 50,
   "ext": [
    4,
    96
   ],
   "conteo": {
    "facil": 1,
    "medio": 0,
    "dificil": 0
   },
   "total": 1,
   "predominio": [
    "facil"
   ],
   "mixta": false,
   "tandas": [
    "T05"
   ],
   "filas_excel": [
    35
   ],
   "fichas": {
    "total": 0,
    "por_categoria": {}
   },
   "encuestas": {
    "personas": 0,
    "por_categoria": {
     "estado": 0,
     "cruces": 0,
     "ruido": 0,
     "iluminacion": 0,
     "descanso": 0,
     "otro": 0
    },
    "via_unica": 0,
    "via_mencion": 0
   },
   "capas": [
    "tono",
    "cuerpo"
   ]
  },
  {
   "id": "mu",
   "nombre": "Almirante Muñoz",
   "etiqueta": "Almirante Muñoz",
   "tipo": "calle",
   "eje": "v",
   "pos": 54.4,
   "ext": [
    4,
    96
   ],
   "conteo": {
    "facil": 0,
    "medio": 0,
    "dificil": 2
   },
   "total": 2,
   "predominio": [
    "dificil"
   ],
   "mixta": false,
   "tandas": [
    "T09",
    "T13"
   ],
   "filas_excel": [
    64,
    129
   ],
   "fichas": {
    "total": 2,
    "por_categoria": {
     "estado": 2,
     "otro": 1
    }
   },
   "encuestas": {
    "personas": 0,
    "por_categoria": {
     "estado": 0,
     "cruces": 0,
     "ruido": 0,
     "iluminacion": 0,
     "descanso": 0,
     "otro": 0
    },
    "via_unica": 0,
    "via_mencion": 0
   },
   "capas": [
    "tono",
    "cuerpo",
    "superficie"
   ]
  },
  {
   "id": "go",
   "nombre": "Almirante Goñi",
   "etiqueta": "Almirante Goñi",
   "tipo": "calle",
   "eje": "v",
   "pos": 65,
   "ext": [
    4,
    96
   ],
   "conteo": {
    "facil": 0,
    "medio": 1,
    "dificil": 3
   },
   "total": 4,
   "predominio": [
    "dificil"
   ],
   "mixta": false,
   "tandas": [
    "T05",
    "T09",
    "T13",
    "T14"
   ],
   "filas_excel": [
    33,
    65,
    130,
    147
   ],
   "fichas": {
    "total": 1,
    "por_categoria": {
     "otro": 1
    }
   },
   "encuestas": {
    "personas": 0,
    "por_categoria": {
     "estado": 0,
     "cruces": 0,
     "ruido": 0,
     "iluminacion": 0,
     "descanso": 0,
     "otro": 0
    },
    "via_unica": 0,
    "via_mencion": 0
   },
   "capas": [
    "tono",
    "cuerpo",
    "superficie"
   ]
  },
  {
   "id": "pe",
   "nombre": "Almirante Pérez",
   "etiqueta": "Almirante Pérez",
   "tipo": "calle",
   "eje": "v",
   "pos": 74,
   "ext": [
    4,
    96
   ],
   "conteo": {
    "facil": 0,
    "medio": 2,
    "dificil": 1
   },
   "total": 3,
   "predominio": [
    "medio"
   ],
   "mixta": false,
   "tandas": [
    "T11",
    "T12",
    "T14"
   ],
   "filas_excel": [
    92,
    110,
    148
   ],
   "fichas": {
    "total": 2,
    "por_categoria": {
     "otro": 1,
     "estado": 1
    }
   },
   "encuestas": {
    "personas": 0,
    "por_categoria": {
     "estado": 0,
     "cruces": 0,
     "ruido": 0,
     "iluminacion": 0,
     "descanso": 0,
     "otro": 0
    },
    "via_unica": 0,
    "via_mencion": 0
   },
   "capas": [
    "tono",
    "cuerpo",
    "superficie"
   ]
  },
  {
   "id": "cl",
   "nombre": "Clave",
   "etiqueta": "Clave",
   "tipo": "calle",
   "eje": "v",
   "pos": 83.8,
   "ext": [
    4,
    96
   ],
   "conteo": {
    "facil": 0,
    "medio": 4,
    "dificil": 6
   },
   "total": 10,
   "predominio": [
    "dificil"
   ],
   "mixta": false,
   "tandas": [
    "T03",
    "T04",
    "T05",
    "T07",
    "T08",
    "T10",
    "T11",
    "T12",
    "T13",
    "T14"
   ],
   "filas_excel": [
    19,
    27,
    34,
    47,
    56,
    75,
    93,
    111,
    131,
    149
   ],
   "fichas": {
    "total": 3,
    "por_categoria": {
     "cruces": 2,
     "ruido": 1
    }
   },
   "encuestas": {
    "personas": 2,
    "por_categoria": {
     "estado": 1,
     "cruces": 1,
     "ruido": 1,
     "iluminacion": 1,
     "descanso": 1,
     "otro": 0
    },
    "via_unica": 2,
    "via_mencion": 1
   },
   "capas": [
    "tono",
    "cuerpo",
    "superficie",
    "sensacion"
   ]
  },
  {
   "id": "ec",
   "nombre": "Echaurren",
   "etiqueta": "Echaurren",
   "tipo": "referencia",
   "eje": "v",
   "pos": 92,
   "ext": [
    4,
    96
   ],
   "conteo": {
    "facil": 0,
    "medio": 1,
    "dificil": 5
   },
   "total": 6,
   "predominio": [
    "dificil"
   ],
   "mixta": false,
   "tandas": [
    "T03",
    "T04",
    "T07",
    "T10",
    "T14"
   ],
   "filas_excel": [
    20,
    28,
    48,
    76,
    77,
    150
   ],
   "fichas": {
    "total": 4,
    "por_categoria": {
     "cruces": 2,
     "estado": 1,
     "ruido": 1,
     "descanso": 1
    }
   },
   "encuestas": {
    "personas": 2,
    "por_categoria": {
     "estado": 1,
     "cruces": 0,
     "ruido": 0,
     "iluminacion": 0,
     "descanso": 0,
     "otro": 0
    },
    "via_unica": 0,
    "via_mencion": 2
   },
   "capas": [
    "tono",
    "cuerpo",
    "superficie",
    "sensacion"
   ]
  }
 ],
 "evidencias": [
  {
   "id": "CF-004",
   "fuente": "CF-004",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-04",
   "unidades": [
    "er"
   ],
   "alcance": "intersección",
   "lugar": "Sotomayor con Errazuriz",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Errázuriz. El lado de Sotomayor (1 o 2) no está identificado; no se asocia a ninguno de los dos ejes.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Desnivel de una fosa séptica (40 × 40 cm, 10 cm de alto); las personas evitan el lugar y suelen cruzar al frente.",
   "dup": "448e7ea0bd"
  },
  {
   "id": "CF-005",
   "fuente": "CF-005",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-04",
   "unidades": [
    "bl"
   ],
   "alcance": "intersección",
   "lugar": "Sotomayor con Blanco",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Blanco. El lado de Sotomayor (1 o 2) no está identificado; no se asocia a ninguno de los dos ejes.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Baldosas sueltas en un área de 5 × 3 m: un tropiezo puede soltar varias.",
   "dup": "f49eb6f92f"
  },
  {
   "id": "CF-006",
   "fuente": "CF-006",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-04",
   "unidades": [
    "bl",
    "mu"
   ],
   "alcance": "intersección",
   "lugar": "Blanco con Almte. Muñoz",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación es el cruce de dos unidades del módulo (Blanco y Almirante Muñoz); la condición está en ese punto.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Bache de 1 × 2 m a todo el ancho de la vereda; dos personas lo pasan de un salto.",
   "dup": "48316985cd"
  },
  {
   "id": "CF-007",
   "fuente": "CF-007",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-04",
   "unidades": [
    "se",
    "go"
   ],
   "alcance": "intersección",
   "lugar": "Serrano con Almte. Goñi",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación es el cruce de Serrano y Almirante Goñi, ambas unidades del módulo.",
   "naturaleza": "observación",
   "superficie": [
    "otro"
   ],
   "sensacion": [],
   "texto": "Veredas de 2,5 m junto a una calzada de 2,5 m: al pasar vehículos rápidos se siente el empuje del aire.",
   "dup": "9a266c0cd5"
  },
  {
   "id": "CF-008",
   "fuente": "CF-008",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-04",
   "unidades": [
    "se"
   ],
   "alcance": "calle",
   "lugar": "Serrano, (multiples partes)",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Serrano (varios puntos).",
   "naturaleza": "observación",
   "superficie": [
    "otro"
   ],
   "sensacion": [
    "incertidumbre"
   ],
   "texto": "Cables colgando en varias fachadas; las personas los evitan caminando en zigzag.",
   "dup": "e923da4894"
  },
  {
   "id": "CF-009",
   "fuente": "CF-009",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-10-29",
   "unidades": [
    "bl"
   ],
   "alcance": "intersección",
   "lugar": "Blanco con Sotomayor",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Blanco. El lado de Sotomayor (1 o 2) no está identificado; no se asocia a ninguno de los dos ejes.",
   "naturaleza": "observación",
   "superficie": [
    "estado",
    "cruces"
   ],
   "sensacion": [],
   "texto": "Desnivel de 5 cm entre vereda y calzada en el cruce; tres personas reducen la velocidad y una tropieza.",
   "dup": "18ca79a2a6"
  },
  {
   "id": "CF-010",
   "fuente": "CF-010",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-10-29",
   "unidades": [
    "pe"
   ],
   "alcance": "calle",
   "lugar": "Pasaje Almirante Pérez",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Almirante Pérez.",
   "naturaleza": "observación",
   "superficie": [
    "otro"
   ],
   "sensacion": [],
   "texto": "Dos autos reducen el espacio peatonal del pasaje; una pareja evita pasar.",
   "dup": "cd5d1e351b"
  },
  {
   "id": "CF-011",
   "fuente": "CF-011",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-10-29",
   "unidades": [],
   "alcance": "corredor",
   "lugar": "Sotomayor frente a Armada",
   "tipo_vinculo": "contexto",
   "criterio": "El lado de Sotomayor (1 o 2) no está identificado; no se asocia a ninguno de los dos ejes.",
   "naturaleza": "observación",
   "superficie": [
    "estado",
    "cruces"
   ],
   "sensacion": [],
   "texto": "Unos 70 m sin vereda demarcada; personas caminan por la calzada.",
   "dup": "298a39872d"
  },
  {
   "id": "CF-012",
   "fuente": "CF-012",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-10-29",
   "unidades": [
    "se"
   ],
   "alcance": "calle",
   "lugar": "Serrano",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Serrano.",
   "naturaleza": "observación",
   "superficie": [
    "cruces",
    "estado"
   ],
   "sensacion": [],
   "texto": "Cruce con superficie irregular y visibilidad limitada; tres peatones ajustan su recorrido.",
   "dup": "de0e3fe471"
  },
  {
   "id": "CF-013",
   "fuente": "CF-013",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-04",
   "unidades": [
    "bl"
   ],
   "alcance": "calle",
   "lugar": "Blanco",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Blanco.",
   "naturaleza": "observación",
   "superficie": [
    "otro",
    "estado"
   ],
   "sensacion": [],
   "texto": "Mucha locomoción, autos estacionados y suelo irregular con hoyos; poca presencia de personas mayores.",
   "dup": "534d74efaf"
  },
  {
   "id": "CF-014",
   "fuente": "CF-014",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-04",
   "unidades": [
    "se"
   ],
   "alcance": "calle",
   "lugar": "Serrano",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Serrano.",
   "naturaleza": "observación",
   "superficie": [],
   "sensacion": [
    "confianza"
   ],
   "texto": "Sector conocido: las personas mayores conversan y se mueven con confianza por veredas amplias.",
   "dup": "ac1685de63"
  },
  {
   "id": "CF-015",
   "fuente": "CF-015",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-04",
   "unidades": [
    "ec"
   ],
   "alcance": "sector",
   "lugar": "Plaza Echaurren serca de San Martin",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Plaza Echaurren (unidad de referencia «Echaurren» del módulo).",
   "naturaleza": "observación",
   "superficie": [
    "cruces"
   ],
   "sensacion": [],
   "texto": "Sin semáforos ni cruces definidos; las subidas y bajadas dificultan cruzar con bastón.",
   "dup": "991d0c65be"
  },
  {
   "id": "CF-016",
   "fuente": "CF-016",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-03",
   "unidades": [
    "ps"
   ],
   "alcance": "tramo",
   "lugar": "Sotomayor hacia prat",
   "tipo_vinculo": "directo",
   "criterio": "El tramo de Sotomayor hacia Prat corresponde al sector «Prat y Sotomayor» del eje superior.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Veredas con desniveles y hoyos de unos 20 × 20 cm; a una persona con muleta le cuesta caminar segura.",
   "dup": "092e46bcc8"
  },
  {
   "id": "CF-017",
   "fuente": "CF-017",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-03",
   "unidades": [],
   "alcance": "corredor",
   "lugar": "estación puerto, hacia clave o san martin",
   "tipo_vinculo": "contexto",
   "criterio": "Describe un corredor hacia dos destinos posibles; no identifica una sola calle.",
   "naturaleza": "observación",
   "superficie": [
    "cruces"
   ],
   "sensacion": [],
   "texto": "Pocos carteles para orientarse desde estación Puerto hacia Clave o San Martín.",
   "dup": "89cd6b492e"
  },
  {
   "id": "CF-018",
   "fuente": "CF-018",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-03",
   "unidades": [],
   "alcance": "corredor",
   "lugar": "plaza sotomayor a plaza echaurren",
   "tipo_vinculo": "contexto",
   "criterio": "Corredor entre plazas; la emoción es interpretada por quien observa.",
   "naturaleza": "interpretación",
   "superficie": [],
   "sensacion": [
    "temor"
   ],
   "texto": "Una persona camina rápido, como con temor a un asalto, entre dos plazas.",
   "dup": "bc9a89aa4d"
  },
  {
   "id": "CF-020",
   "fuente": "CF-020",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-05",
   "unidades": [
    "bl"
   ],
   "alcance": "calle",
   "lugar": "Paradero en Blanco",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación es un paradero en Blanco.",
   "naturaleza": "observación",
   "superficie": [
    "ruido"
   ],
   "sensacion": [],
   "texto": "Bocinas de micros y personas agrupadas en el paradero dificultan ver qué micro llega.",
   "dup": "168d28002a"
  },
  {
   "id": "CF-021",
   "fuente": "CF-021",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-04",
   "unidades": [
    "ps"
   ],
   "alcance": "tramo",
   "lugar": "Sotomayor doblando por prat",
   "tipo_vinculo": "directo",
   "criterio": "El giro de Sotomayor hacia Prat corresponde al sector «Prat y Sotomayor» del eje superior.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Borde de vereda roto que no sirve de apoyo a quien camina con muleta.",
   "dup": "ab33528fdd"
  },
  {
   "id": "CF-022",
   "fuente": "CF-022",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-04",
   "unidades": [
    "se"
   ],
   "alcance": "calle",
   "lugar": "Serrano",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Serrano.",
   "naturaleza": "observación",
   "superficie": [],
   "sensacion": [
    "ambiente social"
   ],
   "texto": "Calle activa: la gente se saluda con los locatarios; las veredas son anchas.",
   "dup": "8c704aeb57"
  },
  {
   "id": "CF-023",
   "fuente": "CF-023",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-04",
   "unidades": [
    "se"
   ],
   "alcance": "calle",
   "lugar": "Serrano",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Serrano. Se omiten datos personales de la vecina.",
   "naturaleza": "observación",
   "superficie": [],
   "sensacion": [
    "ambiente social"
   ],
   "texto": "Una vecina conversa brevemente con el equipo; la calle funciona como ambiente social de veredas anchas.",
   "dup": "753f1ebdbe"
  },
  {
   "id": "CF-024",
   "fuente": "CF-024",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-04",
   "unidades": [
    "ec"
   ],
   "alcance": "sector",
   "lugar": "Plaza Echaurren",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Plaza Echaurren. Se omiten detalles sensibles sobre terceros.",
   "naturaleza": "observación",
   "superficie": [],
   "sensacion": [
    "compañía",
    "inseguridad"
   ],
   "texto": "Las personas mayores se reúnen sentadas en fila para acompañarse; el registro describe a la vez un ambiente de inseguridad.",
   "dup": "b8160a591c"
  },
  {
   "id": "CF-026",
   "fuente": "CF-026",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-04",
   "unidades": [
    "cl"
   ],
   "alcance": "tramo",
   "lugar": "Plaza Echaurren. Clave",
   "tipo_vinculo": "directo",
   "criterio": "La observación nombra Clave (junto a la plaza Echaurren).",
   "naturaleza": "interpretación",
   "superficie": [],
   "sensacion": [
    "apuro"
   ],
   "texto": "Una mujer mayor transita con apuro, «como si Clave fuese un trámite».",
   "dup": "72b665cb4d"
  },
  {
   "id": "CF-027",
   "fuente": "CF-027",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-06",
   "unidades": [
    "co"
   ],
   "alcance": "calle",
   "lugar": "Cochrane",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Cochrane.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Bache de 1 m y 30 cm de profundidad que ocupa media vereda; se rodea o se cruza la calle.",
   "dup": "7215a693e4"
  },
  {
   "id": "CF-028",
   "fuente": "CF-028",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-06",
   "unidades": [
    "co",
    "pe"
   ],
   "alcance": "intersección",
   "lugar": "Cochrane. Almirante Pérez",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación es el cruce de Cochrane y Almirante Pérez, ambas unidades del módulo.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Sector de vereda destrozado, con hoyos de 10 a 15 cm.",
   "dup": "53815d9b4b"
  },
  {
   "id": "CF-029",
   "fuente": "CF-029",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-06",
   "unidades": [
    "bl",
    "mu"
   ],
   "alcance": "intersección",
   "lugar": "Blanco. Almirante Muñoz",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación es el cruce de Blanco y Almirante Muñoz, ambas unidades del módulo.",
   "naturaleza": "observación",
   "superficie": [
    "estado",
    "otro"
   ],
   "sensacion": [],
   "texto": "Vereda rota con un escalón y fuerte olor a orina junto al muro.",
   "dup": "505ec1c9fd"
  },
  {
   "id": "RU-004",
   "fuente": "RU-004",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-04",
   "unidades": [
    "er"
   ],
   "alcance": "intersección",
   "lugar": "Cruce peatonal en Errazuriz con Sotomayor",
   "tipo_vinculo": "directo",
   "criterio": "El punto relevante nombra Errázuriz. El lado de Sotomayor (1 o 2) no está identificado; no se asocia a ninguno de los dos ejes.",
   "naturaleza": "observación",
   "superficie": [
    "otro"
   ],
   "sensacion": [
    "incertidumbre"
   ],
   "texto": "Cables eléctricos colgando en el cruce; la persona avanza con cuidado y muchos caminan en zigzag.",
   "dup": "c1bb26957a"
  },
  {
   "id": "RU-005",
   "fuente": "RU-005",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-04",
   "unidades": [
    "er"
   ],
   "alcance": "calle",
   "lugar": "Paradero de micros en Errazuriz",
   "tipo_vinculo": "directo",
   "criterio": "El punto relevante es un paradero en Errázuriz.",
   "naturaleza": "observación",
   "superficie": [
    "descanso"
   ],
   "sensacion": [
    "cansancio",
    "agobio"
   ],
   "texto": "El paradero no tiene sombra: la espera bajo el sol produce cansancio y agobio.",
   "dup": "7bdf5bdb01"
  },
  {
   "id": "RU-006",
   "fuente": "RU-006",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-04",
   "unidades": [
    "bl"
   ],
   "alcance": "calle",
   "lugar": "Blanco",
   "tipo_vinculo": "directo",
   "criterio": "El punto relevante nombra Blanco.",
   "naturaleza": "observación",
   "superficie": [
    "ruido"
   ],
   "sensacion": [
    "irritabilidad"
   ],
   "texto": "Ruido molesto y desorientador; las personas expresan irritabilidad y desvían su recorrido.",
   "dup": "8a14729fb5"
  },
  {
   "id": "RU-007",
   "fuente": "RU-007",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-04",
   "unidades": [
    "er"
   ],
   "alcance": "intersección",
   "lugar": "Esquina de Sotomayor por Errazuriz",
   "tipo_vinculo": "directo",
   "criterio": "El punto relevante nombra Errázuriz. El lado de Sotomayor (1 o 2) no está identificado; no se asocia a ninguno de los dos ejes.",
   "naturaleza": "observación",
   "superficie": [
    "cruces"
   ],
   "sensacion": [
    "sorpresa"
   ],
   "texto": "Sin demarcación, la persona no identifica dónde girar y tropieza.",
   "dup": "07f4551526"
  },
  {
   "id": "RU-008",
   "fuente": "RU-008",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-04",
   "unidades": [
    "co"
   ],
   "alcance": "intersección",
   "lugar": "esquina Cochrane con Sotomayor",
   "tipo_vinculo": "directo",
   "criterio": "El punto relevante nombra Cochrane. El lado de Sotomayor (1 o 2) no está identificado; no se asocia a ninguno de los dos ejes.",
   "naturaleza": "observación",
   "superficie": [
    "cruces",
    "otro"
   ],
   "sensacion": [
    "enojo"
   ],
   "texto": "Sin señalética, una persona queda acorralada entre una micro y una pared y le grita al conductor.",
   "dup": "7a00c3e98a"
  },
  {
   "id": "RU-009",
   "fuente": "RU-009",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-10-29",
   "unidades": [
    "se"
   ],
   "alcance": "intersección",
   "lugar": "Cruce Serrano a Sotomayor",
   "tipo_vinculo": "directo",
   "criterio": "El punto relevante es el cruce de Serrano hacia Sotomayor.",
   "naturaleza": "observación",
   "superficie": [
    "estado",
    "otro"
   ],
   "sensacion": [],
   "texto": "Muchos cambios de textura del pavimento y congestión vehicular; la persona camina mirando el piso.",
   "dup": "f23df89376"
  },
  {
   "id": "RU-010",
   "fuente": "RU-010",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-10-29",
   "unidades": [
    "co"
   ],
   "alcance": "intersección",
   "lugar": "Cochrane con Sotomayor",
   "tipo_vinculo": "directo",
   "criterio": "El punto relevante nombra Cochrane. El lado de Sotomayor (1 o 2) no está identificado; no se asocia a ninguno de los dos ejes.",
   "naturaleza": "observación",
   "superficie": [
    "cruces",
    "ruido"
   ],
   "sensacion": [],
   "texto": "Calle sin demarcar y paradero informal; mucho ruido de micros.",
   "dup": "55804362c6"
  },
  {
   "id": "RU-011",
   "fuente": "RU-011",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-10-29",
   "unidades": [
    "se"
   ],
   "alcance": "intersección",
   "lugar": "Cruce Serrano a Sotomayor",
   "tipo_vinculo": "directo",
   "criterio": "El punto relevante es el cruce de Serrano hacia Sotomayor.",
   "naturaleza": "observación",
   "superficie": [
    "cruces",
    "estado",
    "ruido"
   ],
   "sensacion": [],
   "texto": "Cruces peatonales con desniveles y ruido vehicular; la persona reduce la velocidad y cruza sin semáforo.",
   "dup": "aa164ac7fd"
  },
  {
   "id": "RU-012-a",
   "fuente": "RU-012",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-04",
   "unidades": [
    "co"
   ],
   "alcance": "calle",
   "lugar": "Cochrane",
   "tipo_vinculo": "directo",
   "criterio": "La ficha nombra Cochrane explícitamente (columna K).",
   "naturaleza": "declaración reportada",
   "superficie": [
    "estado"
   ],
   "sensacion": [
    "peligro"
   ],
   "texto": "No elige Cochrane para su recorrido: la considera muy peligrosa y con desniveles.",
   "dup": "22f5146e45"
  },
  {
   "id": "RU-012-b",
   "fuente": "RU-012",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-04",
   "unidades": [
    "se"
   ],
   "alcance": "calle",
   "lugar": "Serrano",
   "tipo_vinculo": "directo",
   "criterio": "La ficha nombra Serrano explícitamente (columnas J, L y N).",
   "naturaleza": "observación",
   "superficie": [],
   "sensacion": [
    "tranquilidad",
    "confianza"
   ],
   "texto": "Serrano es más tranquila, con menos ruido; un ambiente donde todos se conocen.",
   "dup": "22f5146e45"
  },
  {
   "id": "RU-013",
   "fuente": "RU-013",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-04",
   "unidades": [
    "ec"
   ],
   "alcance": "sector",
   "lugar": "Todo el perimetro de la Plaza Echaurren",
   "tipo_vinculo": "directo",
   "criterio": "El punto relevante es el perímetro de la plaza Echaurren.",
   "naturaleza": "observación",
   "superficie": [
    "cruces",
    "estado",
    "ruido"
   ],
   "sensacion": [
    "desorientación",
    "compañía"
   ],
   "texto": "Calles sin semáforos y paso peatonal borroso, desniveles y ruido; la persona se sienta, conversa y es conocida en el sector.",
   "dup": "503f3233bb"
  },
  {
   "id": "RU-014",
   "fuente": "RU-014",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-05",
   "unidades": [],
   "alcance": "corredor",
   "lugar": "Hay númeroso tránsito de personas",
   "tipo_vinculo": "contexto",
   "criterio": "No registra una condición del entorno.",
   "naturaleza": "observación",
   "superficie": [],
   "sensacion": [],
   "texto": "Recorrido de Cochrane hacia un paradero en Blanco sin condición del entorno registrada.",
   "dup": "cc0b683bbb"
  },
  {
   "id": "RU-015",
   "fuente": "RU-015",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-05",
   "unidades": [],
   "alcance": "corredor",
   "lugar": "Hay númeroso tránsito de personas",
   "tipo_vinculo": "contexto",
   "criterio": "Recorrido Cochrane → Errázuriz por Sotomayor: no indica en qué calle está el desnivel.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Veredas en desnivel; la persona espera y rodea el suelo en mal estado.",
   "dup": "bf5b54dfa5"
  },
  {
   "id": "RU-016",
   "fuente": "RU-016",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-05",
   "unidades": [],
   "alcance": "corredor",
   "lugar": "Camina por el costado de la calle, en un sector \"sin vereda\", riesgo de atropello",
   "tipo_vinculo": "contexto",
   "criterio": "Recorrido por Sotomayor entre Cochrane y Blanco. El lado de Sotomayor (1 o 2) no está identificado; no se asocia a ninguno de los dos ejes.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [
    "riesgo"
   ],
   "texto": "Camina por un costado sin vereda, con riesgo de atropello.",
   "dup": "cef0f77eba"
  },
  {
   "id": "RU-017",
   "fuente": "RU-017",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-05",
   "unidades": [],
   "alcance": "corredor",
   "lugar": "Cochrane con Sotomayor → Errázuriz",
   "tipo_vinculo": "contexto",
   "criterio": "Recorrido de Cochrane hacia Errázuriz; sin calle precisa.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Camina por el borde de la vereda, muy cerca de los autos.",
   "dup": "284731a77f"
  },
  {
   "id": "RU-018",
   "fuente": "RU-018",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-04",
   "unidades": [],
   "alcance": "corredor",
   "lugar": "Cochrane con Sotomayor → Blanco",
   "tipo_vinculo": "contexto",
   "criterio": "Recorrido de Cochrane hacia Blanco; sin calle precisa.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "La vereda no definida hace que las personas caminen cerca de los autos; cruza por la mitad de la calle.",
   "dup": "d1c2282ff3"
  },
  {
   "id": "RU-019",
   "fuente": "RU-019",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-04",
   "unidades": [
    "ec"
   ],
   "alcance": "sector",
   "lugar": "Espacios de descanso",
   "tipo_vinculo": "directo",
   "criterio": "El recorrido ocurre en la plaza Echaurren.",
   "naturaleza": "observación",
   "superficie": [
    "descanso"
   ],
   "sensacion": [
    "tranquilidad"
   ],
   "texto": "Bancas a la sombra donde personas mayores conversan con tranquilidad.",
   "dup": "352c38c102"
  },
  {
   "id": "RU-020",
   "fuente": "RU-020",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-05",
   "unidades": [],
   "alcance": "territorio",
   "lugar": "",
   "tipo_vinculo": "contexto",
   "criterio": "La ficha no registra ubicación.",
   "naturaleza": "observación",
   "superficie": [
    "estado",
    "cruces"
   ],
   "sensacion": [
    "calma"
   ],
   "texto": "Cambia de semáforo porque el suelo de la vereda está roto.",
   "dup": "673498e421"
  },
  {
   "id": "RU-021",
   "fuente": "RU-021",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-06",
   "unidades": [
    "se"
   ],
   "alcance": "calle",
   "lugar": "Cruce del ascensor cordillera",
   "tipo_vinculo": "directo",
   "criterio": "El recorrido ocurre por Serrano y el punto relevante (ascensor) está en Serrano.",
   "naturaleza": "observación",
   "superficie": [
    "cruces"
   ],
   "sensacion": [],
   "texto": "Un cruce frente al ascensor la desequilibra; camina más lento para no caer.",
   "dup": "5a47c86726"
  },
  {
   "id": "RU-022",
   "fuente": "RU-022",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-06",
   "unidades": [],
   "alcance": "corredor",
   "lugar": "Los cruces de cada calle",
   "tipo_vinculo": "contexto",
   "criterio": "Recorrido entre plazas, con todos los cruces: sin calle precisa.",
   "naturaleza": "observación",
   "superficie": [
    "ruido",
    "cruces"
   ],
   "sensacion": [],
   "texto": "Persona ciega acompañada: el ruido obliga a hablar fuerte para anticipar obstáculos.",
   "dup": "f533046f17"
  },
  {
   "id": "RU-023",
   "fuente": "RU-023",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-06",
   "unidades": [
    "se"
   ],
   "alcance": "calle",
   "lugar": "Serrano junto a la tienda \"Génesis\"",
   "tipo_vinculo": "directo",
   "criterio": "El punto relevante está en Serrano.",
   "naturaleza": "observación",
   "superficie": [
    "otro"
   ],
   "sensacion": [],
   "texto": "Barricadas interrumpen el paso y obligan a seguir por la calzada.",
   "dup": "c1ea79e348"
  },
  {
   "id": "DF-003",
   "fuente": "DF-003",
   "instrumento": "Ficha antigua: dimensión física",
   "fecha": "",
   "unidades": [
    "er"
   ],
   "alcance": "intersección",
   "lugar": "Errazuriz con Sotomayor",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Errázuriz. El lado de Sotomayor (1 o 2) no está identificado; no se asocia a ninguno de los dos ejes.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Baldosas faltantes y rotas en bandas de 4 a 6 m: tropiezos y pozas de agua.",
   "dup": "e35cd6e4e3"
  },
  {
   "id": "DF-004",
   "fuente": "DF-004",
   "instrumento": "Ficha antigua: dimensión física",
   "fecha": "",
   "unidades": [
    "bl"
   ],
   "alcance": "intersección",
   "lugar": "Sotomayor con Blanco",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Blanco. El lado de Sotomayor (1 o 2) no está identificado; no se asocia a ninguno de los dos ejes.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Agujero y baldosas sueltas sobre un alcantarillado: dos de cada tres personas se detienen.",
   "dup": "dfb90e76e6"
  },
  {
   "id": "DF-005",
   "fuente": "DF-005",
   "instrumento": "Ficha antigua: dimensión física",
   "fecha": "",
   "unidades": [
    "bl"
   ],
   "alcance": "intersección",
   "lugar": "Urriola con Blanco",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Blanco; Urriola no es unidad del módulo.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Bache en todo el cruce peatonal (50 cm × 5 m): tropiezos y menos espacio para caminar.",
   "dup": "6c6d7b0184"
  },
  {
   "id": "DF-006",
   "fuente": "DF-006",
   "instrumento": "Ficha antigua: dimensión física",
   "fecha": "",
   "unidades": [
    "co"
   ],
   "alcance": "calle",
   "lugar": "Cochrane",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Cochrane.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Alcantarillas con rejilla ancha donde las muletas se pueden atascar; todas las personas la evitan.",
   "dup": "99966727cb"
  },
  {
   "id": "DF-007",
   "fuente": "DF-007",
   "instrumento": "Ficha antigua: dimensión física",
   "fecha": "",
   "unidades": [
    "co"
   ],
   "alcance": "intersección",
   "lugar": "Sotomayor con Cochrane",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Cochrane. El lado de Sotomayor (1 o 2) no está identificado; no se asocia a ninguno de los dos ejes.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Hoyos dispersos con barro y agua en el cruce.",
   "dup": "8bc9b799cb"
  },
  {
   "id": "DF-008",
   "fuente": "DF-008",
   "instrumento": "Ficha antigua: dimensión física",
   "fecha": "",
   "unidades": [
    "co"
   ],
   "alcance": "calle",
   "lugar": "Cochrane",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Cochrane.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Calle en muy mal estado y vereda de enfrente estrecha: se debe cruzar por la calzada.",
   "dup": "2c2418854b"
  },
  {
   "id": "DF-012",
   "fuente": "DF-012",
   "instrumento": "Ficha antigua: dimensión física",
   "fecha": "",
   "unidades": [
    "se"
   ],
   "alcance": "calle",
   "lugar": "Serrano",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Serrano.",
   "naturaleza": "observación",
   "superficie": [
    "otro"
   ],
   "sensacion": [],
   "texto": "Barricadas de hormigón tapan la vereda y el cruce; en 10 minutos, 60 personas debieron decidir por dónde pasar.",
   "dup": "331de08940"
  },
  {
   "id": "DF-013",
   "fuente": "DF-013",
   "instrumento": "Ficha antigua: dimensión física",
   "fecha": "",
   "unidades": [
    "er"
   ],
   "alcance": "intersección",
   "lugar": "Errázuriz - Sotomayor",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Errázuriz. El lado de Sotomayor (1 o 2) no está identificado; no se asocia a ninguno de los dos ejes.",
   "naturaleza": "observación",
   "superficie": [
    "cruces",
    "estado"
   ],
   "sensacion": [],
   "texto": "Baches en una zona que se confunde con el cruce habilitado; las personas caminan cerca de los autos.",
   "dup": "32575465e5"
  },
  {
   "id": "DF-014",
   "fuente": "DF-014",
   "instrumento": "Ficha antigua: dimensión física",
   "fecha": "",
   "unidades": [
    "se",
    "cl"
   ],
   "alcance": "intersección",
   "lugar": "Serrano - Clave",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación es el cruce de Serrano y Clave, ambas unidades del módulo.",
   "naturaleza": "observación",
   "superficie": [
    "cruces"
   ],
   "sensacion": [],
   "texto": "Paso de cebra casi imperceptible por el desgaste; 4 de 15 personas dudan dónde cruzar.",
   "dup": "793824963b"
  },
  {
   "id": "DF-015",
   "fuente": "DF-015",
   "instrumento": "Ficha antigua: dimensión física",
   "fecha": "",
   "unidades": [
    "co"
   ],
   "alcance": "intersección",
   "lugar": "Bustamante - Cochrane",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Cochrane; Bustamante no es unidad del módulo.",
   "naturaleza": "observación",
   "superficie": [
    "estado",
    "cruces"
   ],
   "sensacion": [],
   "texto": "Paso de peatones con baches inundados; las personas cruzan mirando el piso.",
   "dup": "bdcf223783"
  },
  {
   "id": "DF-016",
   "fuente": "DF-016",
   "instrumento": "Ficha antigua: dimensión física",
   "fecha": "",
   "unidades": [
    "co"
   ],
   "alcance": "intersección",
   "lugar": "San Martín - Cochrane",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Cochrane; San Martín no tiene franjas en la codificación vigente.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Zanja de 4 a 5 m y 20 cm de profundidad entre vereda y calle; algunas personas caminan por la calzada.",
   "dup": "f52393f1d4"
  },
  {
   "id": "DS-004",
   "fuente": "DS-004",
   "instrumento": "Ficha antigua: dimensión sensorial",
   "fecha": "",
   "unidades": [
    "er"
   ],
   "alcance": "intersección",
   "lugar": "Errazuriz, sotomayor",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Errázuriz. El lado de Sotomayor (1 o 2) no está identificado; no se asocia a ninguno de los dos ejes.",
   "naturaleza": "observación",
   "superficie": [
    "ruido",
    "cruces"
   ],
   "sensacion": [],
   "texto": "Mucho ruido vehicular; el tiempo de cruce es corto para personas mayores.",
   "dup": "ad7ace9f44"
  },
  {
   "id": "DS-005",
   "fuente": "DS-005",
   "instrumento": "Ficha antigua: dimensión sensorial",
   "fecha": "",
   "unidades": [
    "bl"
   ],
   "alcance": "intersección",
   "lugar": "Blanco, Urriola",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Blanco; Urriola no es unidad del módulo.",
   "naturaleza": "observación",
   "superficie": [
    "ruido",
    "cruces"
   ],
   "sensacion": [],
   "texto": "Ruido intermitente; semáforos sin sonido para avisar el cruce.",
   "dup": "09b263846f"
  },
  {
   "id": "DS-006",
   "fuente": "DS-006",
   "instrumento": "Ficha antigua: dimensión sensorial",
   "fecha": "",
   "unidades": [
    "co"
   ],
   "alcance": "calle",
   "lugar": "Cochrane",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Cochrane.",
   "naturaleza": "observación",
   "superficie": [
    "otro",
    "ruido"
   ],
   "sensacion": [],
   "texto": "Micros, taxis y autos estacionados quitan espacio; mucho ruido y sin paradas de micro.",
   "dup": "2d341e147c"
  },
  {
   "id": "DS-007",
   "fuente": "DS-007",
   "instrumento": "Ficha antigua: dimensión sensorial",
   "fecha": "",
   "unidades": [
    "co"
   ],
   "alcance": "intersección",
   "lugar": "Cochrane, Sotomayor",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Cochrane. El lado de Sotomayor (1 o 2) no está identificado; no se asocia a ninguno de los dos ejes.",
   "naturaleza": "observación",
   "superficie": [
    "cruces",
    "ruido",
    "descanso"
   ],
   "sensacion": [],
   "texto": "Sin semáforos ni señalética: hay que intuir cuándo cruzar; ambiente ruidoso y con poca sombra para detenerse.",
   "dup": "f5b6fb1212"
  },
  {
   "id": "DS-008",
   "fuente": "DS-008",
   "instrumento": "Ficha antigua: dimensión sensorial",
   "fecha": "",
   "unidades": [
    "co",
    "cl"
   ],
   "alcance": "intersección",
   "lugar": "Cochrane, clave",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación es el cruce de Cochrane y Clave, ambas unidades del módulo.",
   "naturaleza": "observación",
   "superficie": [
    "cruces",
    "ruido"
   ],
   "sensacion": [],
   "texto": "Pasos peatonales borrosos; quienes usan bastón tienen dificultad para orientarse al cruzar.",
   "dup": "f6f55dc24d"
  },
  {
   "id": "DS-014",
   "fuente": "DS-014",
   "instrumento": "Ficha antigua: dimensión sensorial",
   "fecha": "",
   "unidades": [
    "er"
   ],
   "alcance": "intersección",
   "lugar": "Errázuriz, Sotomayor",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Errázuriz. El lado de Sotomayor (1 o 2) no está identificado; no se asocia a ninguno de los dos ejes.",
   "naturaleza": "observación",
   "superficie": [
    "ruido",
    "cruces"
   ],
   "sensacion": [],
   "texto": "El ruido de vehículos no deja escuchar el semáforo; falta señalética que indique dónde empieza la calle.",
   "dup": "aa6d74eef3"
  },
  {
   "id": "DS-015",
   "fuente": "DS-015",
   "instrumento": "Ficha antigua: dimensión sensorial",
   "fecha": "",
   "unidades": [
    "bl"
   ],
   "alcance": "intersección",
   "lugar": "Blanco, Urriola",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Blanco; Urriola no es unidad del módulo.",
   "naturaleza": "observación",
   "superficie": [
    "ruido",
    "cruces"
   ],
   "sensacion": [],
   "texto": "Semáforos sin sonido y pasos de cebra en mal estado.",
   "dup": "5befb49a23"
  },
  {
   "id": "DS-016",
   "fuente": "DS-016",
   "instrumento": "Ficha antigua: dimensión sensorial",
   "fecha": "",
   "unidades": [
    "co"
   ],
   "alcance": "calle",
   "lugar": "Cochrane",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Cochrane.",
   "naturaleza": "observación",
   "superficie": [
    "otro",
    "ruido"
   ],
   "sensacion": [],
   "texto": "Tránsito vehicular alto y sin paraderos señalizados: es difícil que la locomoción se detenga.",
   "dup": "2184444b23"
  },
  {
   "id": "DS-017",
   "fuente": "DS-017",
   "instrumento": "Ficha antigua: dimensión sensorial",
   "fecha": "",
   "unidades": [
    "co"
   ],
   "alcance": "intersección",
   "lugar": "Cochrane, Sotomayor",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Cochrane. El lado de Sotomayor (1 o 2) no está identificado; no se asocia a ninguno de los dos ejes.",
   "naturaleza": "observación",
   "superficie": [
    "cruces"
   ],
   "sensacion": [],
   "texto": "Calle sin paso de cebra ni líneas: las personas se guían por cómo pasan las micros.",
   "dup": "7bd47fec4f"
  },
  {
   "id": "DS-018",
   "fuente": "DS-018",
   "instrumento": "Ficha antigua: dimensión sensorial",
   "fecha": "",
   "unidades": [
    "se"
   ],
   "alcance": "calle",
   "lugar": "Serrano",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Serrano.",
   "naturaleza": "observación",
   "superficie": [],
   "sensacion": [
    "tranquilidad"
   ],
   "texto": "Lugar limpio y tranquilo, con poco ruido; gente paseando y comprando.",
   "dup": "910c610a79"
  },
  {
   "id": "ENC-004-a",
   "fuente": "ENC-004",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-04",
   "unidades": [
    "co",
    "bl"
   ],
   "alcance": "calle",
   "lugar": "Cochrane, Blanco",
   "tipo_vinculo": "mención explícita",
   "criterio": "El comentario nombra Cochrane y Blanco como calles que evita; la evitación se refiere a ambas.",
   "naturaleza": "declaración reportada",
   "superficie": [],
   "sensacion": [
    "evitación"
   ],
   "texto": "Prefiere caminar más, de Serrano hacia Prat, antes que hacer un trayecto corto por Cochrane o Blanco.",
   "dup": "90d8c573ee"
  },
  {
   "id": "ENC-004-b",
   "fuente": "ENC-004",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-04",
   "unidades": [
    "se"
   ],
   "alcance": "calle",
   "lugar": "Serrano",
   "tipo_vinculo": "mención explícita",
   "criterio": "El comentario nombra Serrano como recorrido preferido.",
   "naturaleza": "declaración reportada",
   "superficie": [],
   "sensacion": [
    "preferencia"
   ],
   "texto": "Prefiere el recorrido por Serrano hacia Prat.",
   "dup": "90d8c573ee"
  },
  {
   "id": "ENC-022-a",
   "fuente": "ENC-022",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-06",
   "unidades": [
    "cl"
   ],
   "alcance": "calle",
   "lugar": "Clave",
   "tipo_vinculo": "mención explícita",
   "criterio": "La cita nombra Clave explícitamente.",
   "naturaleza": "declaración",
   "superficie": [],
   "sensacion": [
    "reparo"
   ],
   "texto": "«No me gusta caminar la calle entera, los ladrones arrancan por Clave».",
   "dup": "6f7dbf7d01"
  },
  {
   "id": "ENC-025-a",
   "fuente": "ENC-025",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-06",
   "unidades": [
    "bl"
   ],
   "alcance": "calle",
   "lugar": "Blanco",
   "tipo_vinculo": "mención explícita",
   "criterio": "La cita nombra Blanco explícitamente.",
   "naturaleza": "declaración",
   "superficie": [],
   "sensacion": [
    "tranquilidad"
   ],
   "texto": "«Encuentro que Blanco es una calle piola».",
   "dup": "8e8ee6da63"
  },
  {
   "id": "ENC-026-a",
   "fuente": "ENC-026",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-06",
   "unidades": [
    "co"
   ],
   "alcance": "calle",
   "lugar": "Cochrane",
   "tipo_vinculo": "mención explícita",
   "criterio": "La cita nombra Cochrane explícitamente.",
   "naturaleza": "declaración",
   "superficie": [
    "otro"
   ],
   "sensacion": [],
   "texto": "«En Cochrane se estacionan los autos en las dos veredas».",
   "dup": "487b4c586f"
  },
  {
   "id": "ENC-027-a",
   "fuente": "ENC-027",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-06",
   "unidades": [
    "bl"
   ],
   "alcance": "calle",
   "lugar": "Blanco",
   "tipo_vinculo": "mención explícita",
   "criterio": "La cita nombra Blanco explícitamente.",
   "naturaleza": "declaración",
   "superficie": [],
   "sensacion": [
    "abandono"
   ],
   "texto": "«Blanco está abandonado».",
   "dup": "174466e0a7"
  },
  {
   "id": "ENC-030-a",
   "fuente": "ENC-030",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-04",
   "unidades": [
    "se"
   ],
   "alcance": "calle",
   "lugar": "Serrano",
   "tipo_vinculo": "mención explícita",
   "criterio": "La cita nombra Serrano explícitamente.",
   "naturaleza": "declaración",
   "superficie": [],
   "sensacion": [
    "facilidad"
   ],
   "texto": "«Serrano es la más fácil de caminar».",
   "dup": "38cff4d013"
  },
  {
   "id": "ENC-031-a",
   "fuente": "ENC-031",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-04",
   "unidades": [
    "co"
   ],
   "alcance": "calle",
   "lugar": "Cochrane",
   "tipo_vinculo": "mención explícita",
   "criterio": "La cita nombra Cochrane explícitamente.",
   "naturaleza": "declaración",
   "superficie": [],
   "sensacion": [
    "caminable"
   ],
   "texto": "«Cochrane es caminable».",
   "dup": "5bc531fb2a"
  },
  {
   "id": "ENC-031-b",
   "fuente": "ENC-031",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-04",
   "unidades": [
    "bl"
   ],
   "alcance": "calle",
   "lugar": "Blanco",
   "tipo_vinculo": "mención explícita",
   "criterio": "La cita nombra Blanco explícitamente.",
   "naturaleza": "declaración",
   "superficie": [],
   "sensacion": [
    "soledad"
   ],
   "texto": "«Blanco no, es muy solo».",
   "dup": "5bc531fb2a"
  },
  {
   "id": "ENC-035-a",
   "fuente": "ENC-035",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-02",
   "unidades": [
    "ec"
   ],
   "alcance": "calle",
   "lugar": "Echaurren",
   "tipo_vinculo": "mención explícita",
   "criterio": "La columna O sitúa el comentario en el estado de los árboles de la plaza Echaurren.",
   "naturaleza": "declaración",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "«Es difícil caminar porque las raíces de los árboles levantan el suelo».",
   "dup": "b100b3549a"
  },
  {
   "id": "ENC-037-a",
   "fuente": "ENC-037",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-14",
   "unidades": [
    "co"
   ],
   "alcance": "calle",
   "lugar": "Cochrane",
   "tipo_vinculo": "mención explícita",
   "criterio": "La cita nombra Cochrane explícitamente.",
   "naturaleza": "declaración",
   "superficie": [
    "otro"
   ],
   "sensacion": [],
   "texto": "«En Cochrane las micros pasan pegadas a la vereda».",
   "dup": "467cc51030"
  },
  {
   "id": "ENC-043-a",
   "fuente": "ENC-043",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-14",
   "unidades": [
    "ec"
   ],
   "alcance": "calle",
   "lugar": "Echaurren",
   "tipo_vinculo": "mención explícita",
   "criterio": "El comentario sitúa el encuentro en la plaza Echaurren.",
   "naturaleza": "declaración reportada",
   "superficie": [],
   "sensacion": [
    "compañía"
   ],
   "texto": "Se reúne con amigos en la plaza Echaurren los sábados.",
   "dup": "c67b88b5bc"
  },
  {
   "id": "ENC-047-a",
   "fuente": "ENC-047",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-14",
   "unidades": [
    "se"
   ],
   "alcance": "calle",
   "lugar": "Serrano",
   "tipo_vinculo": "mención explícita",
   "criterio": "La cita nombra Serrano explícitamente.",
   "naturaleza": "declaración",
   "superficie": [],
   "sensacion": [
    "facilidad relativa"
   ],
   "texto": "«En Serrano por lo menos se puede andar».",
   "dup": "2b44d5fe8e"
  },
  {
   "id": "ENC-048-a",
   "fuente": "ENC-048",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-14",
   "unidades": [
    "bl"
   ],
   "alcance": "calle",
   "lugar": "Blanco",
   "tipo_vinculo": "mención explícita",
   "criterio": "La cita nombra Blanco explícitamente.",
   "naturaleza": "declaración",
   "superficie": [],
   "sensacion": [
    "temor nocturno"
   ],
   "texto": "«De noche no ando ni loco por Blanco».",
   "dup": "d44c02f3d9"
  }
 ],
 "encuestas": {
  "total_filas": 56,
  "personas_60_o_mas": 54,
  "excluidas": [
   "ENC-034",
   "ENC-036"
  ],
  "con_unica_calle": 21,
  "vinculos": [
   {
    "persona": "ENC-004",
    "unidad": "co",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "estado",
     "cruces"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-006",
    "unidad": "co",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "descanso"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-007",
    "unidad": "bl",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "estado"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-013",
    "unidad": "co",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "estado"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-014",
    "unidad": "bl",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "estado"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-015",
    "unidad": "co",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "estado"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-016",
    "unidad": "bl",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "estado",
     "cruces"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-017",
    "unidad": "co",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "estado"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-018",
    "unidad": "co",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [],
    "sensacion": []
   },
   {
    "persona": "ENC-021",
    "unidad": "cl",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "estado",
     "cruces",
     "ruido",
     "iluminacion",
     "descanso"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-022",
    "unidad": "cl",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [],
    "sensacion": []
   },
   {
    "persona": "ENC-026",
    "unidad": "co",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "estado",
     "cruces",
     "ruido",
     "descanso"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-027",
    "unidad": "bl",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "estado",
     "cruces",
     "iluminacion",
     "descanso"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-029",
    "unidad": "co",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "estado",
     "iluminacion"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-030",
    "unidad": "bl",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "estado",
     "cruces",
     "iluminacion",
     "descanso"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-031",
    "unidad": "bl",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "iluminacion",
     "descanso"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-037",
    "unidad": "co",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "estado",
     "ruido"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-042",
    "unidad": "co",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "estado",
     "ruido"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-053",
    "unidad": "bl",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "estado",
     "ruido"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-054",
    "unidad": "co",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "cruces",
     "iluminacion"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-056",
    "unidad": "co",
    "via": "lugar de mayor dificultad (único)",
    "superficie": [
     "ruido"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-004",
    "unidad": "co",
    "via": "mención explícita",
    "superficie": [],
    "sensacion": [
     "evitación"
    ]
   },
   {
    "persona": "ENC-004",
    "unidad": "bl",
    "via": "mención explícita",
    "superficie": [],
    "sensacion": [
     "evitación"
    ]
   },
   {
    "persona": "ENC-004",
    "unidad": "se",
    "via": "mención explícita",
    "superficie": [],
    "sensacion": [
     "preferencia"
    ]
   },
   {
    "persona": "ENC-022",
    "unidad": "cl",
    "via": "mención explícita",
    "superficie": [],
    "sensacion": [
     "reparo"
    ]
   },
   {
    "persona": "ENC-025",
    "unidad": "bl",
    "via": "mención explícita",
    "superficie": [],
    "sensacion": [
     "tranquilidad"
    ]
   },
   {
    "persona": "ENC-026",
    "unidad": "co",
    "via": "mención explícita",
    "superficie": [
     "otro"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-027",
    "unidad": "bl",
    "via": "mención explícita",
    "superficie": [],
    "sensacion": [
     "abandono"
    ]
   },
   {
    "persona": "ENC-030",
    "unidad": "se",
    "via": "mención explícita",
    "superficie": [],
    "sensacion": [
     "facilidad"
    ]
   },
   {
    "persona": "ENC-031",
    "unidad": "co",
    "via": "mención explícita",
    "superficie": [],
    "sensacion": [
     "caminable"
    ]
   },
   {
    "persona": "ENC-031",
    "unidad": "bl",
    "via": "mención explícita",
    "superficie": [],
    "sensacion": [
     "soledad"
    ]
   },
   {
    "persona": "ENC-035",
    "unidad": "ec",
    "via": "mención explícita",
    "superficie": [
     "estado"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-037",
    "unidad": "co",
    "via": "mención explícita",
    "superficie": [
     "otro"
    ],
    "sensacion": []
   },
   {
    "persona": "ENC-043",
    "unidad": "ec",
    "via": "mención explícita",
    "superficie": [],
    "sensacion": [
     "compañía"
    ]
   },
   {
    "persona": "ENC-047",
    "unidad": "se",
    "via": "mención explícita",
    "superficie": [],
    "sensacion": [
     "facilidad relativa"
    ]
   },
   {
    "persona": "ENC-048",
    "unidad": "bl",
    "via": "mención explícita",
    "superficie": [],
    "sensacion": [
     "temor nocturno"
    ]
   }
  ],
  "factores_territorio": {
   "estado": 38,
   "cruces": 27,
   "ruido": 18,
   "iluminacion": 20,
   "descanso": 28
  },
  "emociones_territorio": {
   "inseguridad": 6,
   "agrado": 5,
   "miedo": 5,
   "nostalgia": 4,
   "cansancio": 4,
   "molestia": 3,
   "pena": 3,
   "preocupación": 3,
   "tranquilidad": 3,
   "costumbre": 2,
   "precaución": 2,
   "desorientación": 2,
   "pertenencia": 2,
   "impotencia": 2,
   "atención": 2,
   "orgullo": 2,
   "comodidad": 1,
   "confianza": 1,
   "arraigo": 1,
   "apego": 1,
   "disconformidad": 1,
   "decepción": 1,
   "seguridad": 1,
   "cariño": 1,
   "rabia": 1,
   "resignación": 1,
   "ansiedad": 1,
   "frustración": 1,
   "sorpresa": 1,
   "desagrado": 1,
   "agobio": 1,
   "temor": 1
  },
  "por_persona": [
   {
    "id": "ENC-004",
    "fecha": "2026-11-04",
    "unidad_mayor_dificultad": "co",
    "factores_si": [
     "estado",
     "cruces"
    ],
    "emociones": [
     "comodidad"
    ]
   },
   {
    "id": "ENC-005",
    "fecha": "2026-11-04",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "cruces"
    ],
    "emociones": [
     "confianza"
    ]
   },
   {
    "id": "ENC-006",
    "fecha": "2026-11-04",
    "unidad_mayor_dificultad": "co",
    "factores_si": [
     "descanso"
    ],
    "emociones": [
     "molestia"
    ]
   },
   {
    "id": "ENC-007",
    "fecha": "2026-10-29",
    "unidad_mayor_dificultad": "bl",
    "factores_si": [
     "estado"
    ],
    "emociones": [
     "nostalgia"
    ]
   },
   {
    "id": "ENC-008",
    "fecha": "2026-10-29",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "cruces",
     "descanso"
    ],
    "emociones": [
     "inseguridad"
    ]
   },
   {
    "id": "ENC-009",
    "fecha": "2026-10-29",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "ruido"
    ],
    "emociones": [
     "molestia",
     "cansancio"
    ]
   },
   {
    "id": "ENC-010",
    "fecha": "2026-10-29",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "cruces",
     "descanso"
    ],
    "emociones": [
     "cansancio"
    ]
   },
   {
    "id": "ENC-011",
    "fecha": "2026-10-29",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "cruces"
    ],
    "emociones": [
     "inseguridad"
    ]
   },
   {
    "id": "ENC-012",
    "fecha": "2026-10-29",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "iluminacion",
     "descanso"
    ],
    "emociones": [
     "inseguridad"
    ]
   },
   {
    "id": "ENC-013",
    "fecha": "2026-11-02",
    "unidad_mayor_dificultad": "co",
    "factores_si": [
     "estado"
    ],
    "emociones": [
     "pena"
    ]
   },
   {
    "id": "ENC-014",
    "fecha": "2026-11-02",
    "unidad_mayor_dificultad": "bl",
    "factores_si": [
     "estado"
    ],
    "emociones": [
     "pena"
    ]
   },
   {
    "id": "ENC-015",
    "fecha": "2026-11-02",
    "unidad_mayor_dificultad": "co",
    "factores_si": [
     "estado"
    ],
    "emociones": [
     "agrado"
    ]
   },
   {
    "id": "ENC-016",
    "fecha": "2026-11-02",
    "unidad_mayor_dificultad": "bl",
    "factores_si": [
     "estado",
     "cruces"
    ],
    "emociones": [
     "agrado"
    ]
   },
   {
    "id": "ENC-017",
    "fecha": "2026-11-02",
    "unidad_mayor_dificultad": "co",
    "factores_si": [
     "estado"
    ],
    "emociones": [
     "costumbre"
    ]
   },
   {
    "id": "ENC-018",
    "fecha": "2026-11-06",
    "unidad_mayor_dificultad": "co",
    "factores_si": [],
    "emociones": [
     "agrado",
     "arraigo"
    ]
   },
   {
    "id": "ENC-019",
    "fecha": "2026-11-06",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "iluminacion",
     "descanso"
    ],
    "emociones": [
     "apego",
     "inseguridad"
    ]
   },
   {
    "id": "ENC-020",
    "fecha": "2026-11-06",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "cruces",
     "iluminacion",
     "descanso"
    ],
    "emociones": [
     "disconformidad",
     "decepción"
    ]
   },
   {
    "id": "ENC-021",
    "fecha": "2026-11-02",
    "unidad_mayor_dificultad": "cl",
    "factores_si": [
     "estado",
     "cruces",
     "ruido",
     "iluminacion",
     "descanso"
    ],
    "emociones": []
   },
   {
    "id": "ENC-022",
    "fecha": "2026-11-06",
    "unidad_mayor_dificultad": "cl",
    "factores_si": [],
    "emociones": [
     "seguridad"
    ]
   },
   {
    "id": "ENC-023",
    "fecha": "2026-11-06",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "cruces",
     "ruido",
     "iluminacion",
     "descanso"
    ],
    "emociones": [
     "miedo"
    ]
   },
   {
    "id": "ENC-024",
    "fecha": "2026-11-06",
    "unidad_mayor_dificultad": null,
    "factores_si": [],
    "emociones": [
     "agrado"
    ]
   },
   {
    "id": "ENC-025",
    "fecha": "2026-11-06",
    "unidad_mayor_dificultad": null,
    "factores_si": [],
    "emociones": [
     "precaución"
    ]
   },
   {
    "id": "ENC-026",
    "fecha": "2026-11-06",
    "unidad_mayor_dificultad": "co",
    "factores_si": [
     "estado",
     "cruces",
     "ruido",
     "descanso"
    ],
    "emociones": [
     "agrado",
     "precaución"
    ]
   },
   {
    "id": "ENC-027",
    "fecha": "2026-11-06",
    "unidad_mayor_dificultad": "bl",
    "factores_si": [
     "estado",
     "cruces",
     "iluminacion",
     "descanso"
    ],
    "emociones": [
     "preocupación"
    ]
   },
   {
    "id": "ENC-028",
    "fecha": "2026-11-06",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "cruces",
     "ruido",
     "iluminacion",
     "descanso"
    ],
    "emociones": []
   },
   {
    "id": "ENC-029",
    "fecha": "2026-11-02",
    "unidad_mayor_dificultad": "co",
    "factores_si": [
     "estado",
     "iluminacion"
    ],
    "emociones": [
     "tranquilidad"
    ]
   },
   {
    "id": "ENC-030",
    "fecha": "2026-11-04",
    "unidad_mayor_dificultad": "bl",
    "factores_si": [
     "estado",
     "cruces",
     "iluminacion",
     "descanso"
    ],
    "emociones": []
   },
   {
    "id": "ENC-031",
    "fecha": "2026-11-04",
    "unidad_mayor_dificultad": "bl",
    "factores_si": [
     "iluminacion",
     "descanso"
    ],
    "emociones": []
   },
   {
    "id": "ENC-032",
    "fecha": "2026-11-02",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "iluminacion",
     "descanso"
    ],
    "emociones": [
     "nostalgia"
    ]
   },
   {
    "id": "ENC-033",
    "fecha": "2026-11-04",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "iluminacion",
     "descanso"
    ],
    "emociones": [
     "nostalgia"
    ]
   },
   {
    "id": "ENC-035",
    "fecha": "2026-11-02",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "cruces",
     "iluminacion",
     "descanso"
    ],
    "emociones": [
     "tranquilidad"
    ]
   },
   {
    "id": "ENC-037",
    "fecha": "2026-11-14",
    "unidad_mayor_dificultad": "co",
    "factores_si": [
     "estado",
     "ruido"
    ],
    "emociones": [
     "costumbre",
     "cariño"
    ]
   },
   {
    "id": "ENC-038",
    "fecha": "2026-11-14",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "cruces",
     "descanso"
    ],
    "emociones": [
     "inseguridad",
     "cansancio"
    ]
   },
   {
    "id": "ENC-039",
    "fecha": "2026-11-14",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "cruces",
     "ruido",
     "descanso"
    ],
    "emociones": [
     "preocupación"
    ]
   },
   {
    "id": "ENC-040",
    "fecha": "2026-11-14",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "cruces",
     "ruido",
     "descanso"
    ],
    "emociones": [
     "miedo",
     "rabia"
    ]
   },
   {
    "id": "ENC-041",
    "fecha": "2026-11-14",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "cruces"
    ],
    "emociones": [
     "desorientación"
    ]
   },
   {
    "id": "ENC-042",
    "fecha": "2026-11-14",
    "unidad_mayor_dificultad": "co",
    "factores_si": [
     "estado",
     "ruido"
    ],
    "emociones": [
     "resignación"
    ]
   },
   {
    "id": "ENC-043",
    "fecha": "2026-11-14",
    "unidad_mayor_dificultad": null,
    "factores_si": [],
    "emociones": [
     "tranquilidad",
     "pertenencia"
    ]
   },
   {
    "id": "ENC-044",
    "fecha": "2026-11-14",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "cruces",
     "iluminacion",
     "descanso"
    ],
    "emociones": [
     "miedo",
     "impotencia"
    ]
   },
   {
    "id": "ENC-045",
    "fecha": "2026-11-14",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "descanso"
    ],
    "emociones": [
     "cansancio"
    ]
   },
   {
    "id": "ENC-046",
    "fecha": "2026-11-14",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "cruces",
     "ruido",
     "iluminacion",
     "descanso"
    ],
    "emociones": [
     "molestia",
     "ansiedad"
    ]
   },
   {
    "id": "ENC-047",
    "fecha": "2026-11-14",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "cruces",
     "ruido",
     "descanso"
    ],
    "emociones": [
     "preocupación"
    ]
   },
   {
    "id": "ENC-048",
    "fecha": "2026-11-14",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "ruido",
     "iluminacion",
     "descanso"
    ],
    "emociones": [
     "nostalgia",
     "pena"
    ]
   },
   {
    "id": "ENC-049",
    "fecha": "2026-11-14",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "cruces",
     "ruido",
     "iluminacion",
     "descanso"
    ],
    "emociones": [
     "frustración",
     "impotencia"
    ]
   },
   {
    "id": "ENC-050",
    "fecha": "2026-11-03",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "cruces"
    ],
    "emociones": [
     "sorpresa",
     "atención"
    ]
   },
   {
    "id": "ENC-051",
    "fecha": "2026-11-03",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "cruces",
     "ruido"
    ],
    "emociones": [
     "desorientación",
     "atención"
    ]
   },
   {
    "id": "ENC-052",
    "fecha": "2026-11-03",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "ruido",
     "iluminacion"
    ],
    "emociones": [
     "miedo"
    ]
   },
   {
    "id": "ENC-053",
    "fecha": "2026-11-03",
    "unidad_mayor_dificultad": "bl",
    "factores_si": [
     "estado",
     "ruido"
    ],
    "emociones": [
     "desagrado"
    ]
   },
   {
    "id": "ENC-054",
    "fecha": "2026-11-03",
    "unidad_mayor_dificultad": "co",
    "factores_si": [
     "cruces",
     "iluminacion"
    ],
    "emociones": [
     "inseguridad"
    ]
   },
   {
    "id": "ENC-055",
    "fecha": "2026-11-03",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "descanso"
    ],
    "emociones": [
     "agobio"
    ]
   },
   {
    "id": "ENC-056",
    "fecha": "2026-11-03",
    "unidad_mayor_dificultad": "co",
    "factores_si": [
     "ruido"
    ],
    "emociones": [
     "orgullo"
    ]
   },
   {
    "id": "ENC-057",
    "fecha": "2026-11-03",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "cruces",
     "ruido",
     "iluminacion",
     "descanso"
    ],
    "emociones": [
     "temor"
    ]
   },
   {
    "id": "ENC-058",
    "fecha": "2026-11-03",
    "unidad_mayor_dificultad": null,
    "factores_si": [],
    "emociones": [
     "pertenencia",
     "orgullo"
    ]
   },
   {
    "id": "ENC-059",
    "fecha": "2026-11-03",
    "unidad_mayor_dificultad": null,
    "factores_si": [
     "estado",
     "cruces",
     "descanso"
    ],
    "emociones": [
     "miedo"
    ]
   }
  ],
  "citas_contexto": [
   {
    "fuente": "ENC-004",
    "texto": "«Comodidad, ya que vive ahí»."
   },
   {
    "fuente": "ENC-013",
    "texto": "«Pena por su estado»."
   },
   {
    "fuente": "ENC-022",
    "texto": "«Nunca me ha pasado nada, para mí es seguro porque todos te conocen»."
   },
   {
    "fuente": "ENC-023",
    "texto": "«Mucho miedo»."
   },
   {
    "fuente": "ENC-025",
    "texto": "«Uno ya cacha» (camina con la mochila por delante)."
   },
   {
    "fuente": "ENC-038",
    "texto": "«Las baldosas sueltas son una trampa»."
   },
   {
    "fuente": "ENC-040",
    "texto": "«El semáforo dura nada y con la muleta no alcanzo a cruzar»."
   },
   {
    "fuente": "ENC-043",
    "texto": "«Uno ya sabe por dónde ir, el que viene de afuera se pierde»."
   },
   {
    "fuente": "ENC-044",
    "texto": "«Antes caminaba solo hasta el puerto, ahora ni a la esquina me atrevo»."
   },
   {
    "fuente": "ENC-046",
    "texto": "«No hay paradero con techo ni dónde sentarse»."
   }
  ]
 }
};
