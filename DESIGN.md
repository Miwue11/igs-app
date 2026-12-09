# DESIGN.md: sistema visual de IGS

La web de IGS tiene que transmitir lo mismo que un slab bien cerrado: rigor, materia y confianza.
La dirección visual sale de la propia etiqueta: azul marino de fondo, dorado como acento y crema
como superficie de la etiqueta. Nada de degradados de colores llamativos ni texto con degradado.

Los valores viven en `cliente/src/estilos/variables.css`. Este documento explica cómo se usan.

## Color

| Token | Uso |
|---|---|
| `--azul` `#13233A` | Texto principal, cabecera, pie, portada, botón oscuro |
| `--dorado` `#D9A441` | Acción principal, foco del teclado, subrayado del menú, selección de texto |
| `--dorado-texto` `#87621A` | Texto pequeño dorado sobre blanco (cumple contraste AA) |
| `--granate` `#5E1220` | Solo la etiqueta 10 PRISTINE y detalles de la marca |
| `--crema` `#FBF5E7` | Fondo de lo seleccionado o destacado (opción de servicio, columna Express) |
| `--fondo` / `--blanco` | Fondo de página / tarjetas y bandas |

Reglas: el azul y el dorado son los principales; el rojo/granate solo en detalles. Ningún
color de estado (verde, error) se usa como decoración.

## Logotipo

`componentes/ui/LogoIGS.jsx`: el slab inclinado y con grosor hace de I, delante de la G y la S, y
debajo van las rayas amarilla y roja de la etiqueta. Las letras están convertidas a trazos y toman
`currentColor`, así que valen sobre azul (blancas) o sobre blanco (azules). Al pasar el ratón el
reflejo cruza el plástico del slab. `public/logo-igs.svg` es la misma pieza en archivo, con letras
azules, y `public/favicon-igs.svg` es solo el slab, para la pestaña del navegador.

## Tipografía

- **Archivo** (variable, ejes de peso y anchura). Los titulares usan la misma familia más ancha
  (`--ancho-titular: 116%`) y con el espaciado recogido (`--tracking-titular`), como el rótulo
  de la etiqueta. El texto corrido va a anchura normal.
- **IBM Plex Mono** solo para datos: IDs de certificado, códigos de pedido y números de paso.
  Nunca como adorno.
- Cifras con `tabular-nums` en precios, tablas y subnotas para que no bailen.
- Titulares con `text-wrap: balance`; párrafos con `text-wrap: pretty`.

## Textos

- Sin punto medio ni rayas como separadores: listas con comas, títulos de pestaña con « | ».
- Sin antetítulos encima de los titulares y sin textos de ayuda bajo las imágenes.
- Sin glifos (✓, →) en lugar de iconos: los iconos son SVG de trazo.

## Espacio y superficies

- Secciones a 88 px (48 px en móvil). Más aire encima de un titular que debajo.
- Las secciones alternan fondo gris y banda blanca (`.seccion-banda`) en lugar de meter todo
  en tarjetas. Los pasos del proceso son una línea de tiempo, no cuatro cajas iguales.
- **Nada de tarjetas sombreadas.** La jerarquía la dan los filetes de 1 px, los fondos (gris,
  blanco, crema, azul) y la tipografía. Solo los slabs de la portada proyectan sombra, porque son
  objetos físicos. Prohibidas las barras de color en un solo lado de una caja.
- La carta de precios de la portada son columnas separadas por filetes; las preguntas
  frecuentes, un índice con filetes. Lo destacado se marca con fondo crema, no con sombra.

## Movimiento

Basado en los principios de Emil Kowalski:

- Curva `--ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`) para toda la interfaz. Nunca `ease-in`.
- Duraciones: 140 ms (`--t-rapida`) para color y pulsación, 220 ms (`--t-media`) para
  desplegables y subrayados. Solo el visor de fotos y la entrada de la portada pasan de 300 ms.
- Los botones ceden a `scale(.97)` al pulsarlos. Nada aparece desde `scale(0)`.
- Transiciones con propiedades concretas, nunca `transition: all`.
- Todo el movimiento vive en `cliente/src/estilos/movimiento.css` y es mejora progresiva.
- **Entre páginas:** View Transitions API (`enrutador/transicion.js`); la cabecera se queda quieta
  y el contenido entra con un fundido corto.
- **Al hacer scroll** (CSS `animation-timeline`, sin JavaScript): los bloques aparecen una vez,
  la línea de «Cómo funciona» se llena de dorado, la cabecera gana sombra al despegarse y los
  slabs tienen un paralaje suave.
- **Efectos del gradeo:** un reflejo cruza el plástico de los slabs al cargar y al pasar el
  ratón (enmascarado con la propia foto); las etiquetas de la escala suben 2 px con el mismo
  reflejo; el escudo de «Certificado verificado» dibuja su visto; el total de la calculadora
  destella al cambiar; copiar el enlace muestra un visto.
- Con `prefers-reduced-motion` se desactiva todo y la página se ve igual, solo que quieta.

## Visor 3D del slab

`componentes/visor3d/VisorSlab3D.jsx` monta las dos fotos del slab (delante y detrás) en una caja
CSS 3D con grosor y cantos de plástico. Sin librerías: `transform-style: preserve-3d`.

- No lleva texto de ayuda visible; las instrucciones van solo para lectores de pantalla.
- Se gira arrastrando con el ratón o el dedo (con inercia), se voltea con doble clic o con el
  botón, y se acerca con pellizco, Ctrl + rueda o los botones + y −.
- Teclado: flechas para girar, V para dar la vuelta, + y − para el zoom, 0 para restablecer.
- En el móvil solo captura el gesto horizontal (`touch-action: pan-y`): deslizar en vertical
  sigue desplazando la página.
- El ángulo se escribe en variables CSS (`--giro-x`, `--giro-y`, `--luz`) sin pasar por el
  estado de React; React solo pinta la cara visible y el zoom. Los cálculos son funciones puras
  en `utilidades/giro3d.js` y el gesto vive en `hooks/useGiro3D.js`.
- En la portada se balancea en reposo hasta que alguien lo toca, y solo mientras se ve. Con
  «reducir movimiento» no hay balanceo ni inercia.
- En la ficha de un producto se usa cuando hay foto del anverso y del reverso, en una vitrina
  azul; si no, se muestran las fotos como antes.

## Accesibilidad

- Foco visible dorado de 3 px en todo lo interactivo.
- Contraste mínimo 4,5:1 en texto normal.
- Objetivos táctiles de 44 px (`--toque`).
- En el móvil la cabecera no se queda fija para no ocupar la pantalla.
