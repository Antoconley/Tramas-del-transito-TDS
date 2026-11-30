# Tramas del tránsito — sitio público (V15)

Visualización interactiva sobre la percepción de las personas mayores acerca de la dificultad de
transitar Barrio Puerto (Valparaíso) y el entorno de Plaza Lavalle (Buenos Aires).

## Publicar en GitHub Pages

1. Subir el contenido DESCOMPRIMIDO a la raíz del repositorio (no el ZIP como único archivo).
   La carpeta `_revision_V15/` contiene solo documentación, capturas y pruebas de revisión: puede omitirse.
2. Settings → Pages → Deploy from a branch → `main` → `/ (root)`.
3. Entrada: `index.html` (HTML 1, el estudio). «Explorar tramas» abre `visualizacion.html` (HTML 2).

También funciona abriendo `index.html` con doble clic: si el navegador no permite leer el JSON
desde el disco, se usa la copia `data/datos-publicos.js`.

## Estructura

```text
index.html            HTML 1 · portada animada y cuatro láminas del estudio
visualizacion.html    HTML 2 · superposición, separación, comparación y vista individual
css/style.css         única hoja de estilos (variables de color, tiempos y diagramación)
js/script.js          único script (CONFIG al inicio: tiempos, trama, textos y niveles)
data/                 datos públicos procesados (Barrio Puerto y Plaza Lavalle, ambos empíricos)
assets/img/           fotografía del módulo
```

`data/simulacion-buenos-aires.*` es un archivo heredado de versiones anteriores a V8: la interfaz
ya no lo carga. Se conserva sin cambios.

## Alcance de los datos

- Franjas, calles, tandas y recuentos provienen de `codificacion modelo grupo 3.xlsx`; encuestas y
  fichas, de `Grupo 3 (1).xlsx` (ver `fuentes` en `data/datos-publicos.json`).
- V11 a V14 no modifican los archivos de datos; V15 solo agrega fichas de observación de Buenos Aires (ver abajo). La variación gráfica de la trama superpuesta es una síntesis
  visual de las vistas introductorias: todas las franjas registradas se dibujan y, en la comparación
  y en la vista individual, coinciden exactamente con su eje.
- Superficie y Sensación de una calle muestran primero los registros vinculados explícitamente a ella.
  Debajo, en un bloque aparte rotulado «Resultados generales del sector» / «Experiencias generales del
  sector», aparecen los resultados de las encuestas de todo el territorio (también en las calles con el
  nivel en gris). Esos resultados no se atribuyen a la calle (V14).
- V15: 19 registros de fichas de observación de Buenos Aires («Grupo 3 (2).xlsx»). Los que nombran una
  calle o un cruce del módulo aparecen en Superficie de esa calle; los demás (Plaza Lavalle, su interior,
  perímetro o cruces sin identificar) aparecen como «Observaciones de terreno en el sector», separados de
  las encuestas. Los recuentos de personas observadas no se suman a las encuestas.

## Movimiento reducido

Si el sistema operativo pide reducir el movimiento (en Windows: Configuración → Accesibilidad →
Efectos visuales → «Efectos de animación» desactivado), la página lo respeta: no hay desplazamientos
ni elevaciones, solo fundidos breves. Para verificar las animaciones sin cambiar el sistema, agregar
`?movimiento=completo` (o `#movimiento-completo`) a la dirección —también funciona abriendo el archivo
con doble clic— o usar el enlace «Ver con animaciones» que aparece en la portada; `?movimiento=sistema`
vuelve a la preferencia del sistema. Ver `_revision_V15/ENTREGA_V15.md`.

## Diseño

La composición sigue el wireframe último (`Ultimo_Wireframe_Conley_TDS26.pdf`), medido a 1920 × 1080:
tipografía Atkinson Hyperlegible, botones rectangulares unidos al borde, cuadrados numerados, bandas
inferiores de 15,8 vh y recuadros de información con esquinas redondeadas.

V13 ajusta, según las láminas 7 y 8 de `wireframes ultimo.pdf`: entrada lateral de los botones unidos al
borde derecho y aumento de 1,04 al pasar el cursor; franjas que sobresalen de la cuadrícula en la trama
superpuesta y, con menor irregularidad, en los territorios separados (posiciones deterministas, mismas
franjas, colores, opacidades y animación de construcción). Los parámetros están en `CONFIG.trama`
(`superpuesta`, `separada`, `limites`) de `js/script.js`.
