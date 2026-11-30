/* Copia de datos-publicos.json para abrir el sitio sin servidor (file://). Generado por tools/procesar_datos.py */
window.TRAMAS_DATOS = {
 "version": "V8",
 "generado_con": "tools/procesar_datos.py",
 "fuentes": {
  "codificacion": "codificacion modelo grupo 3.xlsx · BP: «02 Franjas detalle», «03 Resumen T01-T14» · BA: «(ARG) 02 Franjas detalle», «(ARG) 03 Resumen T01-T14»",
  "encuestas": "Grupo 3 (1).xlsx · «(CL)  Encuestas» y «(ARG)  Encuestas»",
  "fichas_bp": "Grupo 3 (1).xlsx · fichas de Chile (procesadas en V4/V5; ver trabajo/trazabilidad)",
  "geometria_ba": "tramas argentina.pdf · reconstrucción en tools/emparejar_tandas_argentina.py",
  "fichas_ba": "Grupo 3 (2).xlsx · «(ARG) Condiciones físicas y sen» filas 4–13 (A–M y Q–Y) y «(ARG) Recorrido de usuarios» filas 4–12 (V15; ver _revision_V15)"
 },
 "nota_geometria": "Las posiciones de franjas son una representación gráfica del módulo, no coordenadas geográficas.",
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
 "valencia_emociones": {
  "favorable": [
   "agrado",
   "tranquilidad",
   "pertenencia",
   "orgullo",
   "comodidad",
   "confianza",
   "arraigo",
   "apego",
   "seguridad",
   "cariño",
   "paz",
   "alegría",
   "alivio",
   "emoción",
   "familiaridad",
   "relajo",
   "felicidad",
   "entretención",
   "frescura",
   "contento",
   "satisfacción",
   "naturalidad",
   "amor"
  ],
  "desfavorable": [
   "inseguridad",
   "miedo",
   "cansancio",
   "molestia",
   "pena",
   "preocupación",
   "desorientación",
   "impotencia",
   "disconformidad",
   "decepción",
   "rabia",
   "resignación",
   "ansiedad",
   "frustración",
   "desagrado",
   "agobio",
   "temor",
   "falta de empatía"
  ],
  "ambivalente": [
   "nostalgia",
   "melancolía",
   "costumbre",
   "precaución",
   "atención",
   "sorpresa",
   "adrenalina",
   "curiosidad"
  ]
 },
 "territorios": {
  "bp": {
   "nombre": "Barrio Puerto",
   "lugar": "Valparaíso, Chile.",
   "geometria": {
    "grosorH": 7.0,
    "grosorV": 5.2
   },
   "reticula": {
    "h": [
     5.5,
     14.5,
     25.5,
     38,
     52,
     66,
     78,
     90
    ],
    "v": [
     8,
     16.5,
     26,
     35.7,
     45,
     54.4,
     65,
     74,
     83.8,
     92
    ]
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
   "unidades": [
    {
     "id": "prs",
     "nombre": "Prat, Sotomayor y Serrano",
     "etiqueta": "Prat · Sotomayor · Serrano",
     "tipo": "sector",
     "eje": "h",
     "pos": 5.5,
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
     "capas": [
      "tono",
      "cuerpo"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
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
     "capas": [
      "tono",
      "cuerpo",
      "superficie"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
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
     "capas": [
      "tono",
      "cuerpo",
      "superficie",
      "sensacion"
     ],
     "menciones": {
      "mayor": 2,
      "menor": 28
     }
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
     "capas": [
      "tono",
      "cuerpo"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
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
     "capas": [
      "tono",
      "cuerpo"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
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
     "capas": [
      "tono",
      "cuerpo",
      "superficie",
      "sensacion"
     ],
     "menciones": {
      "mayor": 22,
      "menor": 4
     }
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
     "capas": [
      "tono",
      "cuerpo"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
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
     "capas": [
      "tono",
      "cuerpo",
      "superficie",
      "sensacion"
     ],
     "menciones": {
      "mayor": 15,
      "menor": 3
     }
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
     "capas": [
      "tono",
      "cuerpo"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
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
     "capas": [
      "tono",
      "cuerpo",
      "superficie",
      "sensacion"
     ],
     "menciones": {
      "mayor": 2,
      "menor": 6
     }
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
     "capas": [
      "tono",
      "cuerpo"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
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
     "capas": [
      "tono",
      "cuerpo"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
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
     "capas": [
      "tono",
      "cuerpo"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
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
     "capas": [
      "tono",
      "cuerpo"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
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
     "capas": [
      "tono",
      "cuerpo"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
    },
    {
     "id": "iv",
     "nombre": "Entre Sotomayor y Almirante Goñi",
     "etiqueta": "entre Sotomayor y Goñi",
     "tipo": "intertramo",
     "eje": "v",
     "pos": 45,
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
     "capas": [
      "tono",
      "cuerpo"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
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
     "capas": [
      "tono",
      "cuerpo",
      "superficie"
     ],
     "menciones": {
      "mayor": 2,
      "menor": 1
     }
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
     "capas": [
      "tono",
      "cuerpo",
      "superficie"
     ],
     "menciones": {
      "mayor": 7,
      "menor": 0
     }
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
     "capas": [
      "tono",
      "cuerpo",
      "superficie"
     ],
     "menciones": {
      "mayor": 1,
      "menor": 0
     }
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
     "capas": [
      "tono",
      "cuerpo",
      "superficie",
      "sensacion"
     ],
     "menciones": {
      "mayor": 9,
      "menor": 0
     }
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
     "capas": [
      "tono",
      "cuerpo",
      "superficie",
      "sensacion"
     ],
     "menciones": {
      "mayor": 1,
      "menor": 2
     }
    }
   ],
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
   "encuestas": {
    "filas": 56,
    "personas_60_o_mas": 54,
    "excluidas_menores_60": [
     "ENC-034",
     "ENC-036"
    ],
    "dificultad": {
     "n": 54,
     "media": 2.87,
     "distribucion": {
      "1": 13,
      "2": 12,
      "3": 9,
      "4": 9,
      "5": 11
     },
     "media_todas_las_filas": 2.91,
     "n_todas_las_filas": 56,
     "escala": "1 = tránsito muy fácil · 5 = tránsito muy difícil"
    },
    "factores": {
     "estado": {
      "si": 38,
      "n": 53
     },
     "cruces": {
      "si": 27,
      "n": 53
     },
     "ruido": {
      "si": 18,
      "n": 53
     },
     "iluminacion": {
      "si": 20,
      "n": 53
     },
     "descanso": {
      "si": 28,
      "n": 53
     }
    },
    "mayor_todos": 9,
    "mayor_ninguno": 5,
    "emociones": {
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
    "con_emocion": 50,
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
    ],
    "comentarios": [
     {
      "texto": "«Por Sotomayor se puede ir más tranquila porque es ancha».",
      "tema": "superficie",
      "valencia": "favorable"
     },
     {
      "texto": "«Serrano es la más fácil de caminar».",
      "tema": "superficie",
      "valencia": "favorable"
     },
     {
      "texto": "«Algunos pintan murales y se ve lindo».",
      "tema": "superficie",
      "valencia": "favorable"
     },
     {
      "texto": "«Las baldosas sueltas son una trampa».",
      "tema": "superficie",
      "valencia": "desfavorable"
     },
     {
      "texto": "«El semáforo dura nada y con la muleta no alcanzo a cruzar».",
      "tema": "superficie",
      "valencia": "desfavorable"
     },
     {
      "texto": "«No hay paradero con techo ni dónde sentarse».",
      "tema": "superficie",
      "valencia": "desfavorable"
     },
     {
      "texto": "«Nunca me ha pasado nada, para mí es seguro porque todos te conocen».",
      "tema": "sensacion",
      "valencia": "favorable"
     },
     {
      "texto": "«Uno ya sabe por dónde ir».",
      "tema": "sensacion",
      "valencia": "favorable"
     },
     {
      "texto": "«Muy lindo el recuerdo, siempre te encuentras con la misma gente».",
      "tema": "sensacion",
      "valencia": "favorable"
     },
     {
      "texto": "«Antes caminaba solo hasta el puerto, ahora ni a la esquina me atrevo».",
      "tema": "sensacion",
      "valencia": "desfavorable"
     },
     {
      "texto": "«Mucho miedo».",
      "tema": "sensacion",
      "valencia": "desfavorable"
     },
     {
      "texto": "«Pena por su estado».",
      "tema": "sensacion",
      "valencia": "desfavorable"
     }
    ]
   },
   "fichas_observacion": true
  },
  "ba": {
   "nombre": "Buenos Aires",
   "lugar": "Entorno de Plaza Lavalle, Argentina.",
   "geometria": {
    "grosorH": 7.0,
    "grosorV": 5.2
   },
   "reticula": {
    "h": [
     19.9,
     32.3,
     44.6,
     57.0,
     69.3,
     81.7,
     94.1
    ],
    "v": [
     7.8,
     17.3,
     26.8,
     36.3,
     45.8,
     55.3,
     64.8,
     74.3,
     83.8,
     93.3
    ]
   },
   "totales": {
    "general": 141,
    "verde": 81,
    "amarillo": 44,
    "rojo": 16,
    "ubicadas": 141,
    "pendientes": {
     "total": 0,
     "verde": 0,
     "amarillo": 0,
     "rojo": 0,
     "filas_excel": [],
     "motivo": ""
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
    "unidades": 16
   },
   "unidades": [
    {
     "id": "URU",
     "nombre": "Uruguay",
     "etiqueta": "Uruguay",
     "tipo": "calle",
     "eje": "h",
     "pos": 19.9,
     "ext": [
      3,
      97
     ],
     "conteo": {
      "facil": 6,
      "medio": 4,
      "dificil": 1
     },
     "total": 11,
     "predominio": [
      "facil"
     ],
     "mixta": false,
     "tandas": [
      "T02",
      "T04",
      "T09",
      "T11",
      "T12",
      "T13",
      "T14"
     ],
     "filas_excel": [
      12,
      30,
      77,
      78,
      100,
      101,
      107,
      108,
      119,
      120,
      132
     ],
     "capas": [
      "tono",
      "cuerpo",
      "superficie"
     ],
     "menciones": {
      "mayor": 4,
      "menor": 1
     }
    },
    {
     "id": "IUT",
     "nombre": "Entre Uruguay y Talcahuano",
     "etiqueta": "",
     "tipo": "intertramo",
     "eje": "h",
     "pos": 32.3,
     "ext": [
      3,
      97
     ],
     "conteo": {
      "facil": 1,
      "medio": 1,
      "dificil": 0
     },
     "total": 2,
     "predominio": [
      "facil",
      "medio"
     ],
     "mixta": true,
     "tandas": [
      "T04",
      "T11"
     ],
     "filas_excel": [
      37,
      104
     ],
     "capas": [
      "tono",
      "cuerpo"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
    },
    {
     "id": "TAL",
     "nombre": "Talcahuano",
     "etiqueta": "Talcahuano",
     "tipo": "calle",
     "eje": "h",
     "pos": 44.6,
     "ext": [
      3,
      97
     ],
     "conteo": {
      "facil": 17,
      "medio": 4,
      "dificil": 2
     },
     "total": 23,
     "predominio": [
      "facil"
     ],
     "mixta": false,
     "tandas": [
      "T01",
      "T03",
      "T04",
      "T05",
      "T06",
      "T07",
      "T08",
      "T09",
      "T12",
      "T13",
      "T14"
     ],
     "filas_excel": [
      5,
      6,
      20,
      21,
      22,
      31,
      32,
      43,
      44,
      55,
      56,
      66,
      72,
      79,
      80,
      81,
      109,
      110,
      121,
      122,
      133,
      134,
      135
     ],
     "capas": [
      "tono",
      "cuerpo",
      "superficie",
      "sensacion"
     ],
     "menciones": {
      "mayor": 3,
      "menor": 12
     }
    },
    {
     "id": "ITL",
     "nombre": "Entre Talcahuano y Libertad",
     "etiqueta": "",
     "tipo": "intertramo",
     "eje": "h",
     "pos": 57.0,
     "ext": [
      49,
      97
     ],
     "conteo": {
      "facil": 0,
      "medio": 1,
      "dificil": 0
     },
     "total": 1,
     "predominio": [
      "medio"
     ],
     "mixta": false,
     "tandas": [
      "T09"
     ],
     "filas_excel": [
      86
     ],
     "capas": [
      "tono",
      "cuerpo"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
    },
    {
     "id": "LIB",
     "nombre": "Libertad",
     "etiqueta": "Libertad",
     "tipo": "calle",
     "eje": "h",
     "pos": 69.3,
     "ext": [
      3,
      97
     ],
     "conteo": {
      "facil": 18,
      "medio": 5,
      "dificil": 0
     },
     "total": 23,
     "predominio": [
      "facil"
     ],
     "mixta": false,
     "tandas": [
      "T03",
      "T04",
      "T05",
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
      23,
      24,
      33,
      34,
      45,
      46,
      57,
      58,
      67,
      68,
      82,
      83,
      91,
      102,
      103,
      111,
      112,
      123,
      124,
      136,
      137
     ],
     "capas": [
      "tono",
      "cuerpo",
      "superficie",
      "sensacion"
     ],
     "menciones": {
      "mayor": 4,
      "menor": 5
     }
    },
    {
     "id": "ILC",
     "nombre": "Entre Libertad y Cerrito",
     "etiqueta": "",
     "tipo": "intertramo",
     "eje": "h",
     "pos": 81.7,
     "ext": [
      3,
      51
     ],
     "conteo": {
      "facil": 1,
      "medio": 1,
      "dificil": 0
     },
     "total": 2,
     "predominio": [
      "facil",
      "medio"
     ],
     "mixta": true,
     "tandas": [
      "T02",
      "T04"
     ],
     "filas_excel": [
      15,
      38
     ],
     "capas": [
      "tono",
      "cuerpo"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
    },
    {
     "id": "CER",
     "nombre": "Cerrito",
     "etiqueta": "Cerrito",
     "tipo": "calle",
     "eje": "h",
     "pos": 94.1,
     "ext": [
      3,
      97
     ],
     "conteo": {
      "facil": 8,
      "medio": 10,
      "dificil": 3
     },
     "total": 21,
     "predominio": [
      "medio"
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
      "T09",
      "T10",
      "T12",
      "T13"
     ],
     "filas_excel": [
      7,
      8,
      9,
      13,
      14,
      25,
      35,
      36,
      47,
      48,
      59,
      69,
      84,
      85,
      92,
      93,
      113,
      114,
      125,
      126
     ],
     "capas": [
      "tono",
      "cuerpo",
      "superficie",
      "sensacion"
     ],
     "menciones": {
      "mayor": 5,
      "menor": 5
     }
    },
    {
     "id": "CRR",
     "nombre": "Av. Corrientes",
     "etiqueta": "Av. Corrientes",
     "tipo": "calle",
     "eje": "v",
     "pos": 7.8,
     "ext": [
      4,
      96
     ],
     "conteo": {
      "facil": 5,
      "medio": 4,
      "dificil": 3
     },
     "total": 12,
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
      "T06",
      "T08",
      "T09",
      "T10",
      "T12"
     ],
     "filas_excel": [
      10,
      16,
      26,
      39,
      49,
      60,
      73,
      87,
      94,
      95,
      115
     ],
     "capas": [
      "tono",
      "cuerpo",
      "superficie"
     ],
     "menciones": {
      "mayor": 9,
      "menor": 1
     }
    },
    {
     "id": "ICL",
     "nombre": "Entre Av. Corrientes y Lavalle",
     "etiqueta": "",
     "tipo": "intertramo",
     "eje": "v",
     "pos": 17.3,
     "ext": [
      4,
      96
     ],
     "conteo": {
      "facil": 0,
      "medio": 2,
      "dificil": 2
     },
     "total": 4,
     "predominio": [
      "medio",
      "dificil"
     ],
     "mixta": true,
     "tandas": [
      "T01",
      "T04",
      "T05",
      "T06"
     ],
     "filas_excel": [
      11,
      42,
      54,
      62
     ],
     "capas": [
      "tono",
      "cuerpo"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
    },
    {
     "id": "LAV",
     "nombre": "Lavalle",
     "etiqueta": "Lavalle",
     "tipo": "calle",
     "eje": "v",
     "pos": 26.8,
     "ext": [
      4,
      96
     ],
     "conteo": {
      "facil": 3,
      "medio": 5,
      "dificil": 2
     },
     "total": 10,
     "predominio": [
      "medio"
     ],
     "mixta": false,
     "tandas": [
      "T05",
      "T07",
      "T08",
      "T09",
      "T10",
      "T13",
      "T14"
     ],
     "filas_excel": [
      50,
      51,
      70,
      74,
      88,
      96,
      97,
      127,
      128,
      138
     ],
     "capas": [
      "tono",
      "cuerpo",
      "superficie",
      "sensacion"
     ],
     "menciones": {
      "mayor": 3,
      "menor": 5
     }
    },
    {
     "id": "ILT",
     "nombre": "Entre Lavalle y Tucumán",
     "etiqueta": "",
     "tipo": "intertramo",
     "eje": "v",
     "pos": 36.3,
     "ext": [
      4,
      96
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
      "T02",
      "T06"
     ],
     "filas_excel": [
      19,
      63
     ],
     "capas": [
      "tono",
      "cuerpo"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
    },
    {
     "id": "TUC",
     "nombre": "Tucumán",
     "etiqueta": "Tucumán",
     "tipo": "calle",
     "eje": "v",
     "pos": 45.8,
     "ext": [
      4,
      96
     ],
     "conteo": {
      "facil": 8,
      "medio": 1,
      "dificil": 0
     },
     "total": 9,
     "predominio": [
      "facil"
     ],
     "mixta": false,
     "tandas": [
      "T02",
      "T03",
      "T04",
      "T05",
      "T06",
      "T09",
      "T10",
      "T13",
      "T14"
     ],
     "filas_excel": [
      17,
      27,
      40,
      52,
      61,
      89,
      98,
      129,
      139
     ],
     "capas": [
      "tono",
      "cuerpo",
      "superficie"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 11
     }
    },
    {
     "id": "ITV",
     "nombre": "Entre Tucumán y Viamonte",
     "etiqueta": "",
     "tipo": "intertramo",
     "eje": "v",
     "pos": 55.3,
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
      "T06"
     ],
     "filas_excel": [
      64
     ],
     "capas": [
      "tono",
      "cuerpo"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
    },
    {
     "id": "VIA",
     "nombre": "Viamonte",
     "etiqueta": "Viamonte",
     "tipo": "calle",
     "eje": "v",
     "pos": 64.8,
     "ext": [
      4,
      96
     ],
     "conteo": {
      "facil": 4,
      "medio": 3,
      "dificil": 0
     },
     "total": 7,
     "predominio": [
      "facil"
     ],
     "mixta": false,
     "tandas": [
      "T03",
      "T04",
      "T08",
      "T11",
      "T12",
      "T13",
      "T14"
     ],
     "filas_excel": [
      28,
      41,
      75,
      105,
      116,
      130,
      140
     ],
     "capas": [
      "tono",
      "cuerpo",
      "superficie"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 10
     }
    },
    {
     "id": "CBA",
     "nombre": "Av. Córdoba",
     "etiqueta": "Av. Córdoba",
     "tipo": "calle",
     "eje": "v",
     "pos": 83.8,
     "ext": [
      4,
      96
     ],
     "conteo": {
      "facil": 5,
      "medio": 3,
      "dificil": 3
     },
     "total": 11,
     "predominio": [
      "facil"
     ],
     "mixta": false,
     "tandas": [
      "T02",
      "T03",
      "T05",
      "T08",
      "T09",
      "T10",
      "T11",
      "T12",
      "T13"
     ],
     "filas_excel": [
      18,
      29,
      53,
      76,
      90,
      99,
      106,
      117,
      118,
      131
     ],
     "capas": [
      "tono",
      "cuerpo",
      "superficie",
      "sensacion"
     ],
     "menciones": {
      "mayor": 3,
      "menor": 2
     }
    },
    {
     "id": "RCB",
     "nombre": "Al costado derecho de Av. Córdoba",
     "etiqueta": "",
     "tipo": "referencia",
     "eje": "v",
     "pos": 93.3,
     "ext": [
      4,
      96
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
      "T06",
      "T07"
     ],
     "filas_excel": [
      65,
      71
     ],
     "capas": [
      "tono",
      "cuerpo"
     ],
     "menciones": {
      "mayor": 0,
      "menor": 0
     }
    }
   ],
   "franjas": [
    {
     "id": "ARG001",
     "fila": 5,
     "tanda": "T01",
     "unidad": "TAL",
     "lado": "Izquierda",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG002",
     "fila": 6,
     "tanda": "T01",
     "unidad": "TAL",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG003",
     "fila": 7,
     "tanda": "T01",
     "unidad": "CER",
     "lado": "Izquierda",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG004",
     "fila": 8,
     "tanda": "T01",
     "unidad": "CER",
     "lado": "Derecha",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG005",
     "fila": 9,
     "tanda": "T01",
     "unidad": "CER",
     "lado": "Derecha",
     "cat": "dificil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG006",
     "fila": 10,
     "tanda": "T01",
     "unidad": "CRR",
     "lado": "No indicado",
     "cat": "facil",
     "n": 2,
     "estado": "ubicada",
     "ext": [
      4,
      96
     ]
    },
    {
     "id": "ARG007",
     "fila": 11,
     "tanda": "T01",
     "unidad": "ICL",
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
     "id": "ARG008",
     "fila": 12,
     "tanda": "T02",
     "unidad": "URU",
     "lado": "Izquierda",
     "cat": "dificil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG009",
     "fila": 13,
     "tanda": "T02",
     "unidad": "CER",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG010",
     "fila": 14,
     "tanda": "T02",
     "unidad": "CER",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG011",
     "fila": 15,
     "tanda": "T02",
     "unidad": "ILC",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG012",
     "fila": 16,
     "tanda": "T02",
     "unidad": "CRR",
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
     "id": "ARG013",
     "fila": 17,
     "tanda": "T02",
     "unidad": "TUC",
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
     "id": "ARG014",
     "fila": 18,
     "tanda": "T02",
     "unidad": "CBA",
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
     "id": "ARG015",
     "fila": 19,
     "tanda": "T02",
     "unidad": "ILT",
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
     "id": "ARG016",
     "fila": 20,
     "tanda": "T03",
     "unidad": "TAL",
     "lado": "Izquierda",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG017",
     "fila": 21,
     "tanda": "T03",
     "unidad": "TAL",
     "lado": "Derecha",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG018",
     "fila": 22,
     "tanda": "T03",
     "unidad": "TAL",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG019",
     "fila": 23,
     "tanda": "T03",
     "unidad": "LIB",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG020",
     "fila": 24,
     "tanda": "T03",
     "unidad": "LIB",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG021",
     "fila": 25,
     "tanda": "T03",
     "unidad": "CER",
     "lado": "Izquierda",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG022",
     "fila": 26,
     "tanda": "T03",
     "unidad": "CRR",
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
     "id": "ARG023",
     "fila": 27,
     "tanda": "T03",
     "unidad": "TUC",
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
     "id": "ARG024",
     "fila": 28,
     "tanda": "T03",
     "unidad": "VIA",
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
     "id": "ARG025",
     "fila": 29,
     "tanda": "T03",
     "unidad": "CBA",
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
     "id": "ARG026",
     "fila": 30,
     "tanda": "T04",
     "unidad": "URU",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG027",
     "fila": 31,
     "tanda": "T04",
     "unidad": "TAL",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG028",
     "fila": 32,
     "tanda": "T04",
     "unidad": "TAL",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG029",
     "fila": 33,
     "tanda": "T04",
     "unidad": "LIB",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG030",
     "fila": 34,
     "tanda": "T04",
     "unidad": "LIB",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG031",
     "fila": 35,
     "tanda": "T04",
     "unidad": "CER",
     "lado": "Izquierda",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG032",
     "fila": 36,
     "tanda": "T04",
     "unidad": "CER",
     "lado": "Derecha",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG033",
     "fila": 37,
     "tanda": "T04",
     "unidad": "IUT",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG034",
     "fila": 38,
     "tanda": "T04",
     "unidad": "ILC",
     "lado": "Izquierda",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG035",
     "fila": 39,
     "tanda": "T04",
     "unidad": "CRR",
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
     "id": "ARG036",
     "fila": 40,
     "tanda": "T04",
     "unidad": "TUC",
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
     "id": "ARG037",
     "fila": 41,
     "tanda": "T04",
     "unidad": "VIA",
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
     "id": "ARG038",
     "fila": 42,
     "tanda": "T04",
     "unidad": "ICL",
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
     "id": "ARG039",
     "fila": 43,
     "tanda": "T05",
     "unidad": "TAL",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG040",
     "fila": 44,
     "tanda": "T05",
     "unidad": "TAL",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG041",
     "fila": 45,
     "tanda": "T05",
     "unidad": "LIB",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG042",
     "fila": 46,
     "tanda": "T05",
     "unidad": "LIB",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG043",
     "fila": 47,
     "tanda": "T05",
     "unidad": "CER",
     "lado": "Izquierda",
     "cat": "medio",
     "n": 2,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG044",
     "fila": 48,
     "tanda": "T05",
     "unidad": "CER",
     "lado": "Derecha",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG045",
     "fila": 49,
     "tanda": "T05",
     "unidad": "CRR",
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
     "id": "ARG046",
     "fila": 50,
     "tanda": "T05",
     "unidad": "LAV",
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
     "id": "ARG047",
     "fila": 51,
     "tanda": "T05",
     "unidad": "LAV",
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
     "id": "ARG048",
     "fila": 52,
     "tanda": "T05",
     "unidad": "TUC",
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
     "id": "ARG049",
     "fila": 53,
     "tanda": "T05",
     "unidad": "CBA",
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
     "id": "ARG050",
     "fila": 54,
     "tanda": "T05",
     "unidad": "ICL",
     "lado": "Entre ejes",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      4,
      96
     ]
    },
    {
     "id": "ARG051",
     "fila": 55,
     "tanda": "T06",
     "unidad": "TAL",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG052",
     "fila": 56,
     "tanda": "T06",
     "unidad": "TAL",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG053",
     "fila": 57,
     "tanda": "T06",
     "unidad": "LIB",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG054",
     "fila": 58,
     "tanda": "T06",
     "unidad": "LIB",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG055",
     "fila": 59,
     "tanda": "T06",
     "unidad": "CER",
     "lado": "Izquierda",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG056",
     "fila": 60,
     "tanda": "T06",
     "unidad": "CRR",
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
     "id": "ARG057",
     "fila": 61,
     "tanda": "T06",
     "unidad": "TUC",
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
     "id": "ARG058",
     "fila": 62,
     "tanda": "T06",
     "unidad": "ICL",
     "lado": "Entre ejes",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      4,
      96
     ]
    },
    {
     "id": "ARG059",
     "fila": 63,
     "tanda": "T06",
     "unidad": "ILT",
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
     "id": "ARG060",
     "fila": 64,
     "tanda": "T06",
     "unidad": "ITV",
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
     "id": "ARG061",
     "fila": 65,
     "tanda": "T06",
     "unidad": "RCB",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      4,
      96
     ]
    },
    {
     "id": "ARG062",
     "fila": 66,
     "tanda": "T07",
     "unidad": "TAL",
     "lado": "Derecha",
     "cat": "dificil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG063",
     "fila": 67,
     "tanda": "T07",
     "unidad": "LIB",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG064",
     "fila": 68,
     "tanda": "T07",
     "unidad": "LIB",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG065",
     "fila": 69,
     "tanda": "T07",
     "unidad": "CER",
     "lado": "Izquierda",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG066",
     "fila": 70,
     "tanda": "T07",
     "unidad": "LAV",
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
     "id": "ARG067",
     "fila": 71,
     "tanda": "T07",
     "unidad": "RCB",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      4,
      96
     ]
    },
    {
     "id": "ARG068",
     "fila": 72,
     "tanda": "T08",
     "unidad": "TAL",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG069",
     "fila": 73,
     "tanda": "T08",
     "unidad": "CRR",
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
     "id": "ARG070",
     "fila": 74,
     "tanda": "T08",
     "unidad": "LAV",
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
     "id": "ARG071",
     "fila": 75,
     "tanda": "T08",
     "unidad": "VIA",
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
     "id": "ARG072",
     "fila": 76,
     "tanda": "T08",
     "unidad": "CBA",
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
     "id": "ARG073",
     "fila": 77,
     "tanda": "T09",
     "unidad": "URU",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG074",
     "fila": 78,
     "tanda": "T09",
     "unidad": "URU",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG075",
     "fila": 79,
     "tanda": "T09",
     "unidad": "TAL",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG076",
     "fila": 80,
     "tanda": "T09",
     "unidad": "TAL",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG077",
     "fila": 81,
     "tanda": "T09",
     "unidad": "TAL",
     "lado": "Derecha",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG078",
     "fila": 82,
     "tanda": "T09",
     "unidad": "LIB",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG079",
     "fila": 83,
     "tanda": "T09",
     "unidad": "LIB",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG080",
     "fila": 84,
     "tanda": "T09",
     "unidad": "CER",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG081",
     "fila": 85,
     "tanda": "T09",
     "unidad": "CER",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG082",
     "fila": 86,
     "tanda": "T09",
     "unidad": "ITL",
     "lado": "Derecha",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG083",
     "fila": 87,
     "tanda": "T09",
     "unidad": "CRR",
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
     "id": "ARG084",
     "fila": 88,
     "tanda": "T09",
     "unidad": "LAV",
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
     "id": "ARG085",
     "fila": 89,
     "tanda": "T09",
     "unidad": "TUC",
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
     "id": "ARG086",
     "fila": 90,
     "tanda": "T09",
     "unidad": "CBA",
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
     "id": "ARG087",
     "fila": 91,
     "tanda": "T10",
     "unidad": "LIB",
     "lado": "Derecha",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG088",
     "fila": 92,
     "tanda": "T10",
     "unidad": "CER",
     "lado": "Izquierda",
     "cat": "dificil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG089",
     "fila": 93,
     "tanda": "T10",
     "unidad": "CER",
     "lado": "Derecha",
     "cat": "dificil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG090",
     "fila": 94,
     "tanda": "T10",
     "unidad": "CRR",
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
     "id": "ARG091",
     "fila": 95,
     "tanda": "T10",
     "unidad": "CRR",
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
     "id": "ARG092",
     "fila": 96,
     "tanda": "T10",
     "unidad": "LAV",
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
     "id": "ARG093",
     "fila": 97,
     "tanda": "T10",
     "unidad": "LAV",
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
     "id": "ARG094",
     "fila": 98,
     "tanda": "T10",
     "unidad": "TUC",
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
     "id": "ARG095",
     "fila": 99,
     "tanda": "T10",
     "unidad": "CBA",
     "lado": "No indicado",
     "cat": "facil",
     "n": 2,
     "estado": "ubicada",
     "ext": [
      4,
      96
     ]
    },
    {
     "id": "ARG096",
     "fila": 100,
     "tanda": "T11",
     "unidad": "URU",
     "lado": "Izquierda",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG097",
     "fila": 101,
     "tanda": "T11",
     "unidad": "URU",
     "lado": "Derecha",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG098",
     "fila": 102,
     "tanda": "T11",
     "unidad": "LIB",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 2,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG099",
     "fila": 103,
     "tanda": "T11",
     "unidad": "LIB",
     "lado": "Derecha",
     "cat": "facil",
     "n": 2,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG100",
     "fila": 104,
     "tanda": "T11",
     "unidad": "IUT",
     "lado": "Derecha",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG101",
     "fila": 105,
     "tanda": "T11",
     "unidad": "VIA",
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
     "id": "ARG102",
     "fila": 106,
     "tanda": "T11",
     "unidad": "CBA",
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
     "id": "ARG103",
     "fila": 107,
     "tanda": "T12",
     "unidad": "URU",
     "lado": "Izquierda",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG104",
     "fila": 108,
     "tanda": "T12",
     "unidad": "URU",
     "lado": "Derecha",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG105",
     "fila": 109,
     "tanda": "T12",
     "unidad": "TAL",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG106",
     "fila": 110,
     "tanda": "T12",
     "unidad": "TAL",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG107",
     "fila": 111,
     "tanda": "T12",
     "unidad": "LIB",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG108",
     "fila": 112,
     "tanda": "T12",
     "unidad": "LIB",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG109",
     "fila": 113,
     "tanda": "T12",
     "unidad": "CER",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG110",
     "fila": 114,
     "tanda": "T12",
     "unidad": "CER",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG111",
     "fila": 115,
     "tanda": "T12",
     "unidad": "CRR",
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
     "id": "ARG112",
     "fila": 116,
     "tanda": "T12",
     "unidad": "VIA",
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
     "id": "ARG113",
     "fila": 117,
     "tanda": "T12",
     "unidad": "CBA",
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
     "id": "ARG114",
     "fila": 118,
     "tanda": "T12",
     "unidad": "CBA",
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
     "id": "ARG115",
     "fila": 119,
     "tanda": "T13",
     "unidad": "URU",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG116",
     "fila": 120,
     "tanda": "T13",
     "unidad": "URU",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG117",
     "fila": 121,
     "tanda": "T13",
     "unidad": "TAL",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG118",
     "fila": 122,
     "tanda": "T13",
     "unidad": "TAL",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG119",
     "fila": 123,
     "tanda": "T13",
     "unidad": "LIB",
     "lado": "Izquierda",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG120",
     "fila": 124,
     "tanda": "T13",
     "unidad": "LIB",
     "lado": "Derecha",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG121",
     "fila": 125,
     "tanda": "T13",
     "unidad": "CER",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG122",
     "fila": 126,
     "tanda": "T13",
     "unidad": "CER",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG123",
     "fila": 127,
     "tanda": "T13",
     "unidad": "LAV",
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
     "id": "ARG124",
     "fila": 128,
     "tanda": "T13",
     "unidad": "LAV",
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
     "id": "ARG125",
     "fila": 129,
     "tanda": "T13",
     "unidad": "TUC",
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
     "id": "ARG126",
     "fila": 130,
     "tanda": "T13",
     "unidad": "VIA",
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
     "id": "ARG127",
     "fila": 131,
     "tanda": "T13",
     "unidad": "CBA",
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
     "id": "ARG128",
     "fila": 132,
     "tanda": "T14",
     "unidad": "URU",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG129",
     "fila": 133,
     "tanda": "T14",
     "unidad": "TAL",
     "lado": "Izquierda",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG130",
     "fila": 134,
     "tanda": "T14",
     "unidad": "TAL",
     "lado": "Izquierda",
     "cat": "dificil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG131",
     "fila": 135,
     "tanda": "T14",
     "unidad": "TAL",
     "lado": "Derecha",
     "cat": "facil",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG132",
     "fila": 136,
     "tanda": "T14",
     "unidad": "LIB",
     "lado": "Izquierda",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      3,
      51
     ]
    },
    {
     "id": "ARG133",
     "fila": 137,
     "tanda": "T14",
     "unidad": "LIB",
     "lado": "Derecha",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      49,
      97
     ]
    },
    {
     "id": "ARG134",
     "fila": 138,
     "tanda": "T14",
     "unidad": "LAV",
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
     "id": "ARG135",
     "fila": 139,
     "tanda": "T14",
     "unidad": "TUC",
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
     "id": "ARG136",
     "fila": 140,
     "tanda": "T14",
     "unidad": "VIA",
     "lado": "No indicado",
     "cat": "medio",
     "n": 1,
     "estado": "ubicada",
     "ext": [
      4,
      96
     ]
    }
   ],
   "encuestas": {
    "filas": 39,
    "personas_60_o_mas": 39,
    "excluidas_menores_60": [],
    "dificultad": {
     "n": 39,
     "media": 1.72,
     "distribucion": {
      "1": 19,
      "2": 14,
      "3": 4,
      "4": 2,
      "5": 0
     },
     "media_todas_las_filas": 1.72,
     "n_todas_las_filas": 39,
     "escala": "1 = tránsito muy fácil · 5 = tránsito muy difícil"
    },
    "factores": {
     "estado": {
      "si": 3,
      "n": 39
     },
     "cruces": {
      "si": 4,
      "n": 39
     },
     "ruido": {
      "si": 1,
      "n": 39
     },
     "iluminacion": {
      "si": 1,
      "n": 39
     },
     "descanso": {
      "si": 0,
      "n": 39
     }
    },
    "mayor_todos": 0,
    "mayor_ninguno": 17,
    "emociones": {
     "tranquilidad": 10,
     "paz": 3,
     "alegría": 2,
     "alivio": 2,
     "emoción": 2,
     "familiaridad": 2,
     "inseguridad": 2,
     "nostalgia": 2,
     "relajo": 2,
     "seguridad": 2,
     "adrenalina": 1,
     "agrado": 1,
     "amor": 1,
     "comodidad": 1,
     "contento": 1,
     "curiosidad": 1,
     "entretención": 1,
     "falta de empatía": 1,
     "felicidad": 1,
     "frescura": 1,
     "melancolía": 1,
     "naturalidad": 1,
     "satisfacción": 1
    },
    "con_emocion": 36,
    "vinculos": [
     {
      "persona": "AR-ENC-006",
      "unidad": "LIB",
      "via": "lugar de mayor dificultad (único)",
      "superficie": [],
      "sensacion": []
     },
     {
      "persona": "AR-ENC-008",
      "unidad": "LIB",
      "via": "lugar de mayor dificultad (único)",
      "superficie": [],
      "sensacion": []
     },
     {
      "persona": "AR-ENC-011",
      "unidad": "CER",
      "via": "lugar de mayor dificultad (único)",
      "superficie": [],
      "sensacion": []
     },
     {
      "persona": "AR-ENC-012",
      "unidad": "CRR",
      "via": "lugar de mayor dificultad (único)",
      "superficie": [],
      "sensacion": []
     },
     {
      "persona": "AR-ENC-015",
      "unidad": "CER",
      "via": "lugar de mayor dificultad (único)",
      "superficie": [],
      "sensacion": []
     },
     {
      "persona": "AR-ENC-016",
      "unidad": "URU",
      "via": "lugar de mayor dificultad (único)",
      "superficie": [],
      "sensacion": []
     },
     {
      "persona": "AR-ENC-019",
      "unidad": "CBA",
      "via": "lugar de mayor dificultad (único)",
      "superficie": [],
      "sensacion": []
     },
     {
      "persona": "AR-ENC-021",
      "unidad": "CRR",
      "via": "lugar de mayor dificultad (único)",
      "superficie": [],
      "sensacion": []
     },
     {
      "persona": "AR-ENC-022",
      "unidad": "LAV",
      "via": "lugar de mayor dificultad (único)",
      "superficie": [],
      "sensacion": []
     },
     {
      "persona": "AR-ENC-024",
      "unidad": "CRR",
      "via": "lugar de mayor dificultad (único)",
      "superficie": [],
      "sensacion": []
     },
     {
      "persona": "AR-ENC-025",
      "unidad": "TAL",
      "via": "lugar de mayor dificultad (único)",
      "superficie": [
       "estado"
      ],
      "sensacion": []
     },
     {
      "persona": "AR-ENC-030",
      "unidad": "TAL",
      "via": "lugar de mayor dificultad (único)",
      "superficie": [],
      "sensacion": []
     },
     {
      "persona": "AR-ENC-032",
      "unidad": "CRR",
      "via": "lugar de mayor dificultad (único)",
      "superficie": [
       "ruido",
       "iluminacion"
      ],
      "sensacion": []
     },
     {
      "persona": "AR-ENC-040",
      "unidad": "URU",
      "via": "lugar de mayor dificultad (único)",
      "superficie": [
       "cruces"
      ],
      "sensacion": []
     },
     {
      "persona": "AR-ENC-042",
      "unidad": "CBA",
      "via": "lugar de mayor dificultad (único)",
      "superficie": [
       "cruces"
      ],
      "sensacion": []
     },
     {
      "persona": "AR-ENC-041",
      "unidad": "TAL",
      "via": "mención explícita",
      "superficie": [
       "otro"
      ],
      "sensacion": [
       "complicación"
      ]
     },
     {
      "persona": "AR-ENC-041",
      "unidad": "LIB",
      "via": "mención explícita",
      "superficie": [
       "otro"
      ],
      "sensacion": [
       "dificultad ocasional"
      ]
     },
     {
      "persona": "AR-ENC-041",
      "unidad": "LAV",
      "via": "mención explícita",
      "superficie": [
       "otro"
      ],
      "sensacion": [
       "complicación"
      ]
     },
     {
      "persona": "AR-ENC-041",
      "unidad": "CER",
      "via": "mención explícita",
      "superficie": [],
      "sensacion": [
       "amplitud"
      ]
     },
     {
      "persona": "AR-ENC-042",
      "unidad": "CER",
      "via": "mención explícita",
      "superficie": [],
      "sensacion": [
       "amplitud"
      ]
     },
     {
      "persona": "AR-ENC-042",
      "unidad": "CBA",
      "via": "mención explícita",
      "superficie": [],
      "sensacion": [
       "desagrado"
      ]
     }
    ],
    "citas_contexto": [
     {
      "fuente": "AR-ENC-014",
      "texto": "«Siento que aquí puedo respirar»."
     },
     {
      "fuente": "AR-ENC-010",
      "texto": "«Está todo bien cuidado»."
     },
     {
      "fuente": "AR-ENC-040",
      "texto": "«Cruzar no es seguro, los autos no paran»."
     },
     {
      "fuente": "AR-ENC-039",
      "texto": "«Los autos no respetan, si quieren te pasan por encima»."
     },
     {
      "fuente": "AR-ENC-041",
      "texto": "«Aquí es como un pulmón verde»."
     },
     {
      "fuente": "AR-ENC-042",
      "texto": "«De noche es muy oscuro, de día está bien»."
     },
     {
      "fuente": "AR-ENC-013",
      "texto": "«Me emociona ver lo lindo que está»."
     },
     {
      "fuente": "AR-ENC-025",
      "texto": "«Si no conoces y preguntas, la gente te ayuda»."
     }
    ],
    "comentarios": [
     {
      "texto": "«Está todo bien cuidado».",
      "tema": "superficie",
      "valencia": "favorable"
     },
     {
      "texto": "«Hay buenas veredas, luz, bancas y vegetación».",
      "tema": "superficie",
      "valencia": "favorable"
     },
     {
      "texto": "«Buena señalización y circulación».",
      "tema": "superficie",
      "valencia": "favorable"
     },
     {
      "texto": "«Cruzar no es seguro, los autos no paran».",
      "tema": "superficie",
      "valencia": "desfavorable"
     },
     {
      "texto": "«Los autos no respetan, si quieren te pasan por encima».",
      "tema": "superficie",
      "valencia": "desfavorable"
     },
     {
      "texto": "«De noche es muy oscuro, de día está bien».",
      "tema": "superficie",
      "valencia": "desfavorable"
     },
     {
      "texto": "«Siento que aquí puedo respirar».",
      "tema": "sensacion",
      "valencia": "favorable"
     },
     {
      "texto": "«Me emociona ver lo lindo que está».",
      "tema": "sensacion",
      "valencia": "favorable"
     },
     {
      "texto": "«Si no conoces y preguntas, la gente te ayuda».",
      "tema": "sensacion",
      "valencia": "favorable"
     },
     {
      "texto": "«De noche, después de las 7, se pone peligroso».",
      "tema": "sensacion",
      "valencia": "desfavorable"
     },
     {
      "texto": "«No me gustan los espacios con mucha gente».",
      "tema": "sensacion",
      "valencia": "desfavorable"
     },
     {
      "texto": "«La empatía de los autos, cero».",
      "tema": "sensacion",
      "valencia": "desfavorable"
     }
    ]
   },
   "fichas_observacion": true
  }
 },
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
   "dup": "448e7ea0bd",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "f49eb6f92f",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "48316985cd",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "9a266c0cd5",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "e923da4894",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "18ca79a2a6",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "cd5d1e351b",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "298a39872d",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "de0e3fe471",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "534d74efaf",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "ac1685de63",
   "territorio": "bp",
   "valencia": "favorable"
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
   "dup": "991d0c65be",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "092e46bcc8",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "89cd6b492e",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "bc9a89aa4d",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "168d28002a",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "ab33528fdd",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "8c704aeb57",
   "territorio": "bp",
   "valencia": "favorable"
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
   "dup": "753f1ebdbe",
   "territorio": "bp",
   "valencia": "favorable"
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
   "dup": "b8160a591c",
   "territorio": "bp",
   "valencia": "mixta"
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
   "dup": "72b665cb4d",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "7215a693e4",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "53815d9b4b",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "505ec1c9fd",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "c1bb26957a",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "7bdf5bdb01",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "8a14729fb5",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "07f4551526",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "7a00c3e98a",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "f23df89376",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "55804362c6",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "aa164ac7fd",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "22f5146e45",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "22f5146e45",
   "territorio": "bp",
   "valencia": "favorable"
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
   "dup": "503f3233bb",
   "territorio": "bp",
   "valencia": "mixta"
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
   "dup": "bf5b54dfa5",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "cef0f77eba",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "284731a77f",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "d1c2282ff3",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "352c38c102",
   "territorio": "bp",
   "valencia": "favorable"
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
   "dup": "673498e421",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "5a47c86726",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "f533046f17",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "c1ea79e348",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "e35cd6e4e3",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "dfb90e76e6",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "6c6d7b0184",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "99966727cb",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "8bc9b799cb",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "2c2418854b",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "331de08940",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "32575465e5",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "793824963b",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "bdcf223783",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "f52393f1d4",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "ad7ace9f44",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "09b263846f",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "2d341e147c",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "f5b6fb1212",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "f6f55dc24d",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "aa6d74eef3",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "5befb49a23",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "2184444b23",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "7bd47fec4f",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "910c610a79",
   "territorio": "bp",
   "valencia": "favorable"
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
   "dup": "90d8c573ee",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "90d8c573ee",
   "territorio": "bp",
   "valencia": "favorable"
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
   "dup": "6f7dbf7d01",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "8e8ee6da63",
   "territorio": "bp",
   "valencia": "favorable"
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
   "dup": "487b4c586f",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "174466e0a7",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "38cff4d013",
   "territorio": "bp",
   "valencia": "favorable"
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
   "dup": "5bc531fb2a",
   "territorio": "bp",
   "valencia": "favorable"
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
   "dup": "5bc531fb2a",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "b100b3549a",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "467cc51030",
   "territorio": "bp",
   "valencia": "desfavorable"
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
   "dup": "c67b88b5bc",
   "territorio": "bp",
   "valencia": "favorable"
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
   "dup": "2b44d5fe8e",
   "territorio": "bp",
   "valencia": "favorable"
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
   "dup": "d44c02f3d9",
   "territorio": "bp",
   "valencia": "desfavorable"
  },
  {
   "id": "AR-ENC-041-a",
   "fuente": "AR-ENC-041",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-21",
   "unidades": [
    "TAL"
   ],
   "alcance": "calle",
   "lugar": "Talcahuano",
   "tipo_vinculo": "mención explícita",
   "criterio": "La cita nombra la calle explícitamente.",
   "naturaleza": "declaración",
   "superficie": [
    "otro"
   ],
   "sensacion": [
    "complicación"
   ],
   "texto": "«En Talcahuano están los tribunales y hay obras, está un poco complicado con tanta gente».",
   "dup": "3da0734d48",
   "territorio": "ba",
   "valencia": "desfavorable"
  },
  {
   "id": "AR-ENC-041-b",
   "fuente": "AR-ENC-041",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-21",
   "unidades": [
    "LIB"
   ],
   "alcance": "calle",
   "lugar": "Libertad",
   "tipo_vinculo": "mención explícita",
   "criterio": "La cita nombra la calle explícitamente.",
   "naturaleza": "declaración",
   "superficie": [
    "otro"
   ],
   "sensacion": [
    "dificultad ocasional"
   ],
   "texto": "«En Libertad a veces no es tan fácil por los colegios, la gente se junta».",
   "dup": "0690ff73ef",
   "territorio": "ba",
   "valencia": "desfavorable"
  },
  {
   "id": "AR-ENC-041-c",
   "fuente": "AR-ENC-041",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-21",
   "unidades": [
    "LAV"
   ],
   "alcance": "calle",
   "lugar": "Lavalle",
   "tipo_vinculo": "mención explícita",
   "criterio": "La cita nombra la calle explícitamente.",
   "naturaleza": "declaración",
   "superficie": [
    "otro"
   ],
   "sensacion": [
    "complicación"
   ],
   "texto": "«En Lavalle […] se juntan en la calle, es complicado».",
   "dup": "28ad8abaf7",
   "territorio": "ba",
   "valencia": "desfavorable"
  },
  {
   "id": "AR-ENC-041-d",
   "fuente": "AR-ENC-041",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-21",
   "unidades": [
    "CER"
   ],
   "alcance": "calle",
   "lugar": "Cerrito",
   "tipo_vinculo": "mención explícita",
   "criterio": "La cita nombra la calle explícitamente.",
   "naturaleza": "declaración",
   "superficie": [],
   "sensacion": [
    "amplitud"
   ],
   "texto": "«Cerrito, la calle es más abierta».",
   "dup": "2f8776dfd4",
   "territorio": "ba",
   "valencia": "favorable"
  },
  {
   "id": "AR-ENC-042-a",
   "fuente": "AR-ENC-042",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-21",
   "unidades": [
    "CER"
   ],
   "alcance": "calle",
   "lugar": "Cerrito",
   "tipo_vinculo": "mención explícita",
   "criterio": "La cita nombra la calle explícitamente.",
   "naturaleza": "declaración",
   "superficie": [],
   "sensacion": [
    "amplitud"
   ],
   "texto": "«Cerrito parece una calle ancha».",
   "dup": "99eea381d7",
   "territorio": "ba",
   "valencia": "favorable"
  },
  {
   "id": "AR-ENC-042-b",
   "fuente": "AR-ENC-042",
   "instrumento": "Encuesta de percepción",
   "fecha": "2026-11-21",
   "unidades": [
    "CBA"
   ],
   "alcance": "calle",
   "lugar": "Av. Córdoba",
   "tipo_vinculo": "mención explícita",
   "criterio": "La cita nombra la calle explícitamente.",
   "naturaleza": "declaración",
   "superficie": [],
   "sensacion": [
    "desagrado"
   ],
   "texto": "«Córdoba no me gusta por una cuestión de estética».",
   "dup": "00f703f066",
   "territorio": "ba",
   "valencia": "desfavorable"
  },
  {
   "id": "AR-FD-04-a",
   "fuente": "(ARG) Condiciones físicas y sen · fila 4 (Q–Y)",
   "instrumento": "Ficha de observación: dimensiones físicas y sensoriales (descriptiva)",
   "fecha": "2026-11-21",
   "unidades": [
    "LAV",
    "TAL"
   ],
   "alcance": "intersección",
   "lugar": "Lavalle y Talcahuano",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación es el cruce de dos calles del módulo (Lavalle y Talcahuano); la condición se describe en ese punto.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Veredas amplias, limpias, despejadas y con pavimento en buen estado; las personas circulan sin tener que esquivar obstáculos.",
   "dup": "b908060b51",
   "territorio": "ba",
   "valencia": "favorable",
   "origen": "Grupo 3 (2).xlsx · V15"
  },
  {
   "id": "AR-FD-04-b",
   "fuente": "(ARG) Condiciones físicas y sen · fila 4 (Q–Y) + (ARG) Recorrido de usuarios · fila 8 (A–N)",
   "instrumento": "Ficha de observación: dimensiones físicas y sensoriales (descriptiva) + Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-21",
   "unidades": [
    "LAV",
    "TAL"
   ],
   "alcance": "intersección",
   "lugar": "Lavalle y Talcahuano",
   "tipo_vinculo": "directo",
   "criterio": "Cruce de Lavalle y Talcahuano. Se une con el recorrido de la fila 8 (mismo observador y fecha; de Talcahuano a Lavalle, «sector en reparación») para no contar dos veces la misma obra.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Sectores en reparación delimitados con barreras de seguridad y señalética. Una persona que usa bastón identifica las barreras y sigue caminando: la señalización permite anticipar los obstáculos.",
   "dup": "528638d15a",
   "territorio": "ba",
   "valencia": "mixta",
   "origen": "Grupo 3 (2).xlsx · V15"
  },
  {
   "id": "AR-CF-07",
   "fuente": "(ARG) Condiciones físicas y sen · fila 7 (A–M)",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-19",
   "unidades": [
    "TAL"
   ],
   "alcance": "calle",
   "lugar": "Talcahuano",
   "tipo_vinculo": "directo",
   "criterio": "La ubicación nombra Talcahuano.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Calles en reparación con barreras de seguridad y carteles que delimitan las obras; las zonas intervenidas están señalizadas y permiten anticipar los obstáculos. Observación de 15 min: 7 adultos mayores (5 sin dificultad observable, 2 con dificultad observable).",
   "observados": {
    "sin_dificultad_observable": 5,
    "con_dificultad_observable": 2,
    "no_se_puede_determinar": 0,
    "total_observados": 7
   },
   "dup": "b7fe443749",
   "territorio": "ba",
   "valencia": "mixta",
   "origen": "Grupo 3 (2).xlsx · V15"
  },
  {
   "id": "AR-RU-05",
   "fuente": "(ARG) Recorrido de usuarios · fila 5 (A–N)",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-21",
   "unidades": [
    "LIB"
   ],
   "alcance": "calle",
   "lugar": "Calle Libertad",
   "tipo_vinculo": "directo",
   "criterio": "Inicio, término y punto relevante del recorrido: calle Libertad.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Calles amplias: una pareja recorre Libertad con calma, sin problemas de movilidad. Ruido de vehículos; día nublado y caluroso, ambiente calmado y agradable.",
   "dup": "cb9302b441",
   "territorio": "ba",
   "valencia": "favorable",
   "origen": "Grupo 3 (2).xlsx · V15"
  },
  {
   "id": "AR-RU-06",
   "fuente": "(ARG) Recorrido de usuarios · fila 6 (A–N)",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-21",
   "unidades": [
    "TAL",
    "VIA"
   ],
   "alcance": "intersección",
   "lugar": "Cruce entre Talcahuano y viamonte",
   "tipo_vinculo": "directo",
   "criterio": "El punto relevante es el cruce de dos calles del módulo (Talcahuano y Viamonte).",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Calles planas: una persona en silla de ruedas, acompañada, se desplaza con normalidad y espera con cuidado para cruzar.",
   "dup": "2a10584f00",
   "territorio": "ba",
   "valencia": "favorable",
   "origen": "Grupo 3 (2).xlsx · V15"
  },
  {
   "id": "AR-CF-04",
   "fuente": "(ARG) Condiciones físicas y sen · fila 4 (A–M)",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-21",
   "unidades": [],
   "alcance": "sector",
   "lugar": "Plaza Lavalle",
   "tipo_vinculo": "contexto",
   "criterio": "La ubicación es «Plaza Lavalle», sin calle identificada: se conserva como información del sector.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Calles limpias, despejadas, amplias y en buen estado: entorno favorable para el desplazamiento autónomo. Observación de 15 min: 1 adulto mayor (1 sin dificultad observable, 0 con dificultad observable).",
   "observados": {
    "sin_dificultad_observable": 1,
    "con_dificultad_observable": 0,
    "no_se_puede_determinar": 0,
    "total_observados": 1
   },
   "vista_sector": true,
   "dup": "2d314dc8a9",
   "territorio": "ba",
   "valencia": "favorable",
   "origen": "Grupo 3 (2).xlsx · V15"
  },
  {
   "id": "AR-CF-05",
   "fuente": "(ARG) Condiciones físicas y sen · fila 5 (A–M)",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-21",
   "unidades": [],
   "alcance": "sector",
   "lugar": "Plaza Lavalle",
   "tipo_vinculo": "contexto",
   "criterio": "La ubicación es «Plaza Lavalle», sin calle identificada: se conserva como información del sector.",
   "naturaleza": "observación",
   "superficie": [
    "estado",
    "otro"
   ],
   "sensacion": [],
   "texto": "Veredas despejadas y árboles grandes que dan sombra: entorno cómodo para desplazarse y conversar. Observación de 15 min: 2 adultos mayores (2 sin dificultad observable, 0 con dificultad observable).",
   "observados": {
    "sin_dificultad_observable": 2,
    "con_dificultad_observable": 0,
    "no_se_puede_determinar": 0,
    "total_observados": 2
   },
   "vista_sector": true,
   "dup": "4e17651714",
   "territorio": "ba",
   "valencia": "favorable",
   "origen": "Grupo 3 (2).xlsx · V15"
  },
  {
   "id": "AR-CF-06",
   "fuente": "(ARG) Condiciones físicas y sen · fila 6 (A–M)",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-19",
   "unidades": [],
   "alcance": "sector",
   "lugar": "Perímetro de Plaza Lavalle",
   "tipo_vinculo": "contexto",
   "criterio": "«Perímetro de Plaza Lavalle» no identifica cuáles calles: no se atribuye a ninguna en particular.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Veredas amplias y en buen estado, pavimento regular sin baches importantes: se camina sin esquivar obstáculos constantemente. Observación de 15 min: 13 adultos mayores (13 sin dificultad observable, 0 con dificultad observable).",
   "observados": {
    "sin_dificultad_observable": 13,
    "con_dificultad_observable": 0,
    "no_se_puede_determinar": 0,
    "total_observados": 13
   },
   "vista_sector": true,
   "dup": "c9c475a0b1",
   "territorio": "ba",
   "valencia": "favorable",
   "origen": "Grupo 3 (2).xlsx · V15"
  },
  {
   "id": "AR-CF-08",
   "fuente": "(ARG) Condiciones físicas y sen · fila 8 (A–M)",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-19",
   "unidades": [],
   "alcance": "sector",
   "lugar": "Plaza Lavalle cerca de libertad",
   "tipo_vinculo": "contexto",
   "criterio": "«Plaza Lavalle cerca de Libertad» describe la plaza, no la calle Libertad: se conserva como información del sector.",
   "naturaleza": "observación",
   "superficie": [
    "otro"
   ],
   "sensacion": [],
   "texto": "Árboles de gran tamaño dan sombra a las veredas; por el calor, las personas prefieren desplazarse por los sectores con sombra. Observación de 15 min: 18 adultos mayores (16 sin dificultad observable, 2 con dificultad observable).",
   "observados": {
    "sin_dificultad_observable": 16,
    "con_dificultad_observable": 2,
    "no_se_puede_determinar": 0,
    "total_observados": 18
   },
   "vista_sector": true,
   "dup": "fa636776d9",
   "territorio": "ba",
   "valencia": "favorable",
   "origen": "Grupo 3 (2).xlsx · V15"
  },
  {
   "id": "AR-CF-09",
   "fuente": "(ARG) Condiciones físicas y sen · fila 9 (A–M)",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-19",
   "unidades": [],
   "alcance": "sector",
   "lugar": "Plaza Lavalle",
   "tipo_vinculo": "contexto",
   "criterio": "La ubicación es «Plaza Lavalle», sin calle identificada: se conserva como información del sector.",
   "naturaleza": "observación",
   "superficie": [
    "otro"
   ],
   "sensacion": [],
   "texto": "Temperatura elevada: mucho calor en los sectores expuestos directamente al sol; se prefiere caminar y permanecer en la sombra. Observación de 15 min: 13 adultos mayores (9 sin dificultad observable, 2 con dificultad observable, 2 sin determinar).",
   "observados": {
    "sin_dificultad_observable": 9,
    "con_dificultad_observable": 2,
    "no_se_puede_determinar": 2,
    "total_observados": 13
   },
   "vista_sector": true,
   "dup": "847dfaf5dd",
   "territorio": "ba",
   "valencia": "desfavorable",
   "origen": "Grupo 3 (2).xlsx · V15"
  },
  {
   "id": "AR-CF-10",
   "fuente": "(ARG) Condiciones físicas y sen · fila 10 (A–M)",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-19",
   "unidades": [],
   "alcance": "sector",
   "lugar": "Interior de Plaza Lavalle",
   "tipo_vinculo": "contexto",
   "criterio": "Interior de Plaza Lavalle: información del sector, no de las calles cercanas.",
   "naturaleza": "observación",
   "superficie": [
    "descanso"
   ],
   "sensacion": [],
   "texto": "Bancas, sillas y distintos lugares donde sentarse: no es necesario recorrer grandes distancias para encontrar dónde descansar. Observación de 15 min: 18 adultos mayores (14 sin dificultad observable, 3 con dificultad observable, 1 sin determinar).",
   "observados": {
    "sin_dificultad_observable": 14,
    "con_dificultad_observable": 3,
    "no_se_puede_determinar": 1,
    "total_observados": 18
   },
   "vista_sector": true,
   "dup": "17c569a598",
   "territorio": "ba",
   "valencia": "favorable",
   "origen": "Grupo 3 (2).xlsx · V15"
  },
  {
   "id": "AR-CF-11",
   "fuente": "(ARG) Condiciones físicas y sen · fila 11 (A–M)",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-19",
   "unidades": [],
   "alcance": "sector",
   "lugar": "Interior Plaza Lavalle, donde practican taichi",
   "tipo_vinculo": "contexto",
   "criterio": "Interior de Plaza Lavalle: información del sector. La columna F de esta fila repite el texto de la observación de la fila 10; la condición se toma de G y M.",
   "naturaleza": "observación",
   "superficie": [
    "otro"
   ],
   "sensacion": [],
   "texto": "Caen pequeñas gotas de líquido amarillento bajo algunos árboles, posiblemente de las chicharras: genera desagrado caminar debajo, aunque den sombra. Observación de 15 min: 24 adultos mayores (18 sin dificultad observable, 4 con dificultad observable, 2 sin determinar).",
   "observados": {
    "sin_dificultad_observable": 18,
    "con_dificultad_observable": 4,
    "no_se_puede_determinar": 2,
    "total_observados": 24
   },
   "vista_sector": true,
   "dup": "7a767f371d",
   "territorio": "ba",
   "valencia": "desfavorable",
   "origen": "Grupo 3 (2).xlsx · V15"
  },
  {
   "id": "AR-CF-12",
   "fuente": "(ARG) Condiciones físicas y sen · fila 12 (A–M) + (ARG) Recorrido de usuarios · fila 11 (A–N)",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales + Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-21",
   "unidades": [],
   "alcance": "sector",
   "lugar": "Cruces perimetrales",
   "tipo_vinculo": "contexto",
   "criterio": "«Cruces perimetrales» no identifica cuáles cruces. Se une con el recorrido de la fila 11 (mismo observador y fecha; «cruce semaforizado» con distintos sistemas gráficos) para no contar dos veces.",
   "naturaleza": "observación",
   "superficie": [
    "cruces"
   ],
   "sensacion": [],
   "texto": "Distintos sistemas gráficos en los semáforos peatonales: algunos con temporizador y otros con luces blancas y rojas; la diferencia puede generar confusión, sobre todo en visitantes. En un recorrido, una persona observa detenidamente los vehículos antes de cruzar. Observación de 15 min: 7 adultos mayores (5 sin dificultad observable, 2 con dificultad observable).",
   "observados": {
    "sin_dificultad_observable": 5,
    "con_dificultad_observable": 2,
    "no_se_puede_determinar": 0,
    "total_observados": 7
   },
   "vista_sector": true,
   "dup": "5c5db6e53d",
   "territorio": "ba",
   "valencia": "desfavorable",
   "origen": "Grupo 3 (2).xlsx · V15"
  },
  {
   "id": "AR-CF-13",
   "fuente": "(ARG) Condiciones físicas y sen · fila 13 (A–M)",
   "instrumento": "Ficha de observación: condiciones físicas y sensoriales",
   "fecha": "2026-11-21",
   "unidades": [],
   "alcance": "sector",
   "lugar": "Cruces de Plaza Lavalle",
   "tipo_vinculo": "contexto",
   "criterio": "«Cruces de Plaza Lavalle» no identifica cuáles cruces: se conserva como información del sector.",
   "naturaleza": "observación",
   "superficie": [
    "cruces"
   ],
   "sensacion": [],
   "texto": "En los semáforos vehiculares el amarillo aparece antes del rojo y también antes del verde: genera incertidumbre sobre el momento en que los vehículos comienzan a avanzar. Observación de 15 min: 5 adultos mayores (2 sin dificultad observable, 3 con dificultad observable).",
   "observados": {
    "sin_dificultad_observable": 2,
    "con_dificultad_observable": 3,
    "no_se_puede_determinar": 0,
    "total_observados": 5
   },
   "vista_sector": true,
   "dup": "596fc297c0",
   "territorio": "ba",
   "valencia": "desfavorable",
   "origen": "Grupo 3 (2).xlsx · V15"
  },
  {
   "id": "AR-FD-05",
   "fuente": "(ARG) Condiciones físicas y sen · fila 5 (Q–Y) + (ARG) Recorrido de usuarios · fila 9 (A–N)",
   "instrumento": "Ficha de observación: dimensiones físicas y sensoriales (descriptiva) + Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-21",
   "unidades": [],
   "alcance": "sector",
   "lugar": "Interior de Plaza Lavalle",
   "tipo_vinculo": "contexto",
   "criterio": "Interior de Plaza Lavalle: información del sector. Se une con el recorrido de la fila 9 (mismo observador y fecha; bancas bajo los árboles de la plaza) para no contar dos veces.",
   "naturaleza": "observación",
   "superficie": [
    "descanso",
    "otro"
   ],
   "sensacion": [],
   "texto": "Árboles de gran tamaño, áreas verdes y numerosos lugares donde sentarse; los sectores con sombra se sienten más frescos. Las personas buscan la sombra para desplazarse, descansar y conversar; en un recorrido, una persona se sienta a descansar en una banca bajo los árboles.",
   "vista_sector": true,
   "dup": "84f1e6815d",
   "territorio": "ba",
   "valencia": "favorable",
   "origen": "Grupo 3 (2).xlsx · V15"
  },
  {
   "id": "AR-RU-04",
   "fuente": "(ARG) Recorrido de usuarios · fila 4 (A–N)",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-21",
   "unidades": [],
   "alcance": "sector",
   "lugar": "Plaza Lavalle",
   "tipo_vinculo": "contexto",
   "criterio": "El punto relevante es «Plaza Lavalle», sin calle identificada: se conserva como información del sector.",
   "naturaleza": "observación",
   "superficie": [
    "descanso"
   ],
   "sensacion": [],
   "texto": "Una persona que camina lento se sienta a descansar a la sombra de un árbol en un día soleado. Ruido de vehículos; temprano, el clima está algo fresco.",
   "vista_sector": true,
   "dup": "c687088e8d",
   "territorio": "ba",
   "valencia": "favorable",
   "origen": "Grupo 3 (2).xlsx · V15"
  },
  {
   "id": "AR-RU-07",
   "fuente": "(ARG) Recorrido de usuarios · fila 7 (A–N)",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-21",
   "unidades": [],
   "alcance": "sector",
   "lugar": "Veredas de Plaza Lavalle",
   "tipo_vinculo": "contexto",
   "criterio": "«Veredas de Plaza Lavalle» no identifica una calle del módulo: se conserva como información del sector.",
   "naturaleza": "observación",
   "superficie": [
    "estado"
   ],
   "sensacion": [],
   "texto": "Veredas amplias, limpias y sin desniveles importantes: el pavimento facilita el desplazamiento autónomo. Mucho calor; la persona prefiere la sombra.",
   "vista_sector": true,
   "dup": "7a157fbb22",
   "territorio": "ba",
   "valencia": "favorable",
   "origen": "Grupo 3 (2).xlsx · V15"
  },
  {
   "id": "AR-RU-10",
   "fuente": "(ARG) Recorrido de usuarios · fila 10 (A–N)",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-21",
   "unidades": [],
   "alcance": "sector",
   "lugar": "Cruce peatonal",
   "tipo_vinculo": "contexto",
   "criterio": "«Cruce peatonal» en un recorrido de Viamonte a Libertad: el cruce no se identifica; se conserva como información del sector.",
   "naturaleza": "observación",
   "superficie": [
    "estado",
    "cruces"
   ],
   "sensacion": [],
   "texto": "Veredas amplias y semáforos peatonales: una pareja espera tranquila la señal para cruzar y se desplaza sin dificultades importantes. Ruido de autos y motocicletas.",
   "vista_sector": true,
   "dup": "11357b32f3",
   "territorio": "ba",
   "valencia": "favorable",
   "origen": "Grupo 3 (2).xlsx · V15"
  },
  {
   "id": "AR-RU-12",
   "fuente": "(ARG) Recorrido de usuarios · fila 12 (A–N)",
   "instrumento": "Ficha de observación: recorrido de un usuario",
   "fecha": "2026-11-21",
   "unidades": [],
   "alcance": "sector",
   "lugar": "Sector arbolado",
   "tipo_vinculo": "contexto",
   "criterio": "«Sector arbolado» en un recorrido de Libertad a Plaza Lavalle: no identifica una calle; se conserva como información del sector.",
   "naturaleza": "observación",
   "superficie": [
    "otro"
   ],
   "sensacion": [],
   "texto": "Caminos despejados y vegetación abundante, pero caen gotas desde los árboles: la persona modifica levemente su recorrido para evitarlas. Calor.",
   "vista_sector": true,
   "dup": "c0b6f99cad",
   "territorio": "ba",
   "valencia": "desfavorable",
   "origen": "Grupo 3 (2).xlsx · V15"
  }
 ],
 "verificacion": {
  "BP 146 filas de franjas idénticas a V5 (id, tanda, color, cantidad)": true,
  "BP total 165 / verde 53 / amarillo 46 / rojo 66": true,
  "BP Prat, Sotomayor y Serrano = resumen": true,
  "BP Prat y Sotomayor = resumen": true,
  "BP Serrano = resumen": true,
  "BP Entre Serrano y Cochrane = resumen": true,
  "BP Entre Sotomayor y Cochrane = resumen": true,
  "BP Cochrane = resumen": true,
  "BP Entre Cochrane y Blanco = resumen": true,
  "BP Blanco = resumen": true,
  "BP Entre Blanco y Errázuriz = resumen": true,
  "BP Errázuriz = resumen": true,
  "BP A la izquierda de Sotomayor 1 = resumen": true,
  "BP Sotomayor 1 = resumen": true,
  "BP Entre Sotomayor 1 y 2 = resumen": true,
  "BP Sotomayor 2 = resumen": true,
  "BP Entre Sotomayor 2 y Almirante Muñoz = resumen": true,
  "BP Entre Sotomayor y Almirante Goñi = resumen": true,
  "BP Almirante Muñoz = resumen": true,
  "BP Almirante Goñi = resumen": true,
  "BP Almirante Pérez = resumen": true,
  "BP Clave = resumen": true,
  "BP Echaurren = resumen": true,
  "BP sin calle (T12) = 3 franjas no ubicadas": true,
  "BP 56 filas de encuesta": true,
  "BP 54 personas de 60+ (2 menores de 60 excluidas)": true,
  "BP media 56 filas = 2,91": true,
  "BP factores = V5 (estado 38, cruces 27, ruido 18, iluminación 20, descanso 28)": true,
  "BP vínculos de calle única = V5 (21)": true,
  "BA Uruguay = resumen": true,
  "BA Uruguay predominio Verde": true,
  "BA Entre Uruguay y Talcahuano = resumen": true,
  "BA Entre Uruguay y Talcahuano predominio Mixta": true,
  "BA Talcahuano = resumen": true,
  "BA Talcahuano predominio Verde": true,
  "BA Entre Talcahuano y Libertad = resumen": true,
  "BA Entre Talcahuano y Libertad predominio Amarillo": true,
  "BA Libertad = resumen": true,
  "BA Libertad predominio Verde": true,
  "BA Entre Libertad y Cerrito = resumen": true,
  "BA Entre Libertad y Cerrito predominio Mixta": true,
  "BA Cerrito = resumen": true,
  "BA Cerrito predominio Amarillo": true,
  "BA Av. Corrientes = resumen": true,
  "BA Av. Corrientes predominio Verde": true,
  "BA Entre Av. Corrientes y Lavalle = resumen": true,
  "BA Entre Av. Corrientes y Lavalle predominio Mixta": true,
  "BA Lavalle = resumen": true,
  "BA Lavalle predominio Amarillo": true,
  "BA Entre Lavalle y Tucumán = resumen": true,
  "BA Entre Lavalle y Tucumán predominio Verde": true,
  "BA Tucumán = resumen": true,
  "BA Tucumán predominio Verde": true,
  "BA Entre Tucumán y Viamonte = resumen": true,
  "BA Entre Tucumán y Viamonte predominio Verde": true,
  "BA Viamonte = resumen": true,
  "BA Viamonte predominio Verde": true,
  "BA Av. Córdoba = resumen": true,
  "BA Av. Córdoba predominio Verde": true,
  "BA Al costado derecho de Av. Córdoba = resumen": true,
  "BA Al costado derecho de Av. Córdoba predominio Verde": true,
  "BA total 141 (detalle = resumen)": true,
  "BA verde 81 / amarillo 44 / rojo 16": true,
  "BA franjas sin unidad = 0": true,
  "BA 39 encuestas, todas de 60+": true,
  "BA media = 1,72": true,
  "BA cita fila 41 «en talcahuano estan los trib…» literal": true,
  "BA cita fila 41 «en libertad aveces no es tan…» literal": true,
  "BA cita fila 41 «en lavalle los abogados se j…» literal": true,
  "BA cita fila 41 «cerrito la calle es mas abie…» literal": true,
  "BA cita fila 42 «cerrito parece una calle anc…» literal": true,
  "BA cita fila 42 «cordoba no me gusta por una …» literal": true,
  "BA cita territorial fila 14 literal": true,
  "BA cita territorial fila 10 literal": true,
  "BA cita territorial fila 40 literal": true,
  "BA cita territorial fila 39 literal": true,
  "BA cita territorial fila 41 literal": true,
  "BA cita territorial fila 42 literal": true,
  "BA cita territorial fila 13 literal": true,
  "BA cita territorial fila 25 literal": true,
  "BP comentario fila 39 «por sotomayor se puede i…» literal": true,
  "BP comentario fila 30 «serrano es la mas facil …» literal": true,
  "BP comentario fila 22 «algunos pintan murales y…» literal": true,
  "BP comentario fila 38 «las baldosas sueltas son…» literal": true,
  "BP comentario fila 40 «el semaforo dura nada y …» literal": true,
  "BP comentario fila 46 «no hay paradero con tech…» literal": true,
  "BP comentario fila 22 «nunca me ha pasado nada,…» literal": true,
  "BP comentario fila 43 «uno ya sabe por donde ir…» literal": true,
  "BP comentario fila 33 «muy lindo el recuerdo, s…» literal": true,
  "BP comentario fila 44 «antes caminaba solo hast…» literal": true,
  "BP comentario fila 23 «mucho miedo…» literal": true,
  "BP comentario fila 13 «pena por su estado…» literal": true,
  "BA comentario fila 10 «esta todo bien cuidado…» literal": true,
  "BA comentario fila 24 «hay buenas veredas, luz,…» literal": true,
  "BA comentario fila 26 «buena senalizacion y cir…» literal": true,
  "BA comentario fila 40 «cruzar no es seguro, los…» literal": true,
  "BA comentario fila 39 «los autos no respetan, s…» literal": true,
  "BA comentario fila 42 «de noche es muy oscuro, …» literal": true,
  "BA comentario fila 14 «siento que aqui puedo re…» literal": true,
  "BA comentario fila 13 «me emociona ver lo lindo…» literal": true,
  "BA comentario fila 25 «si no conoces y pregunta…» literal": true,
  "BA comentario fila 31 «de noche post 7 se pone …» literal": true,
  "BA comentario fila 37 «no me gustan los espacio…» literal": true,
  "BA comentario fila 29 «la empatia de los autos …» literal": true,
  "BP todas las emociones tienen valencia": true,
  "BA todas las emociones tienen valencia": true,
  "BP retícula: 8 ejes horizontales y 10 verticales": true,
  "BA retícula: 7 ejes horizontales y 10 verticales (1 vacío)": true,
  "BP: entre Sotomayor 2 y Muñoz hay un solo eje": true,
  "Privacidad: ningún nombre de participante o encuestador en los datos públicos": true,
  "V15: fichas BA incorporadas sin modificar registros existentes": true,
  "V15: recuentos de fichas BA = celdas I–L (I+J+K = L)": true
 }
};
