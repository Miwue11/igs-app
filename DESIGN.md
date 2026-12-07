# DESIGN.md · Sistema visual de IGS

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

## Tipografía

- **Archivo** (variable, ejes de peso y anchura). Los titulares usan la misma familia más ancha
  (`--ancho-titular: 116%`) y con el espaciado recogido (`--tracking-titular`), como el rótulo
  de la etiqueta. El texto corrido va a anchura normal.
- **IBM Plex Mono** solo para datos: IDs de certificado, códigos de pedido y números de paso.
  Nunca como adorno.
- Cifras con `tabular-nums` en precios, tablas y subnotas para que no bailen.
- Titulares con `text-wrap: balance`; párrafos con `text-wrap: pretty`.

## Espacio y superficies

- Secciones a 88 px (48 px en móvil). Más aire encima de un titular que debajo.
- Las secciones alternan fondo gris y banda blanca (`.seccion-banda`) en lugar de meter todo
  en tarjetas. Los pasos del proceso son una línea de tiempo, no cuatro cajas iguales.
- Elevación en tres niveles (`--sombra-1`, `-2`, `-3`), siempre con desplazamiento y
  desenfoque. Prohibidos los halos planos y las barras de color en un solo lado de una caja.

## Movimiento

Basado en los principios de Emil Kowalski:

- Curva `--ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`) para toda la interfaz. Nunca `ease-in`.
- Duraciones: 140 ms (`--t-rapida`) para color y pulsación, 220 ms (`--t-media`) para
  desplegables y subrayados. Solo el visor de fotos y la entrada de la portada pasan de 300 ms.
- Los botones ceden a `scale(.97)` al pulsarlos. Nada aparece desde `scale(0)`.
- Transiciones con propiedades concretas, nunca `transition: all`.
- Un único momento de entrada: los dos slabs de la portada al cargar.
- Con `prefers-reduced-motion` se desactivan entradas y desplazamientos.

## Accesibilidad

- Foco visible dorado de 3 px en todo lo interactivo.
- Contraste mínimo 4,5:1 en texto normal.
- Objetivos táctiles de 44 px (`--toque`).
- En el móvil la cabecera no se queda fija para no ocupar la pantalla.
