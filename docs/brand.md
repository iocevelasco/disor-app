# Disor — guía de marca para la web

Resumen del *Manual de Identidad Disor (Brand guidelines V1.0)*, pensado para construir la web.
El PDF original no está en el repo (pesa 19,5 MB). Si hay dudas, manda el PDF.

## Qué es Disor
Productora de **diseño 3D multimedia** y animación. Esencia: **fluidez, profundidad y transformación**.
"Disor provee diseño 3D multimedia a clientes diversos destacando la calidad estética. Con una
impronta líquida genera una sensación de 'wow' y un gran interés en quien lo consume."

- **Tono / valores**: líquida, fresca, profesional, eficaz, proactiva, animada.
- **Cómo / para qué** (afiche de marca): líquida · movimiento · estética → conmover · interés · satisfacción.
- **Imaginería**: gotas de agua, esferas blancas 3D, macro de iris, fluidos. Fondos negros con grano
  sutil; tipografía "desintegrada en partículas" para titulares de portada.
- **Dominio de referencia** en el manual: `www.disor.com`.

### Titulares aprobados (se pueden crear más con la misma voz)
1. Animamos Ideas, Impulsamos Historias.
2. El Futuro Se Mueve. Nosotros Lo Animamos.
3. Movimiento Que Transforma.
4. Damos Vida Al Movimiento.
5. Si Se Puede Imaginar, Se Puede Animar.
6. El 3D Es Nuestro Idioma, El Movimiento Nuestra Firma.
7. El Futuro Es Animado, Y Nosotros Lo Diseñamos.
8. No Renderizamos Frames, Esculpimos Momentos.

## Logo y símbolo
- Logotipo **DISOR**: letras D-I-S-R en *Gelion Bold* + el símbolo reemplazando la "O".
  Espaciado entre letras: 2/3X, 2/3X, 1/3X, 2/3X. **Usar siempre el archivo vectorial; no
  recomponerlo con texto.**
- **Símbolo (iso)**: un iris/gota construido con esferas (X, 2X, 3X, 8X, 11X); un punto grande y uno
  chico en rojo/gradiente. Es el ícono para favicon, redes y avatar.
- **Versiones de color**: blanco sobre negro · negro sobre blanco · blanco sobre gradiente ·
  blanco sobre `#E40046`. Los puntos internos van en rojo sobre negro/blanco y en blanco sobre rojo.
- **Área de resguardo**: 2i alrededor (i = ancho del trazo de la "I"). Nada dentro de esa área.
- **Tamaño mínimo**: 0,5 cm de alto (≈ 20 px en pantalla). Sin máximo.
- **No hacer**: cambiar el orden de las letras, aplicar gradientes al logo, estirarlo, usar colores
  fuera del sistema, sombras, espejarlo.

## Paleta web (decisión del cliente, 2026-11-28)
Para la web se usan **Orange, Jet y Moonstone** en lugar del coral y el gradiente del manual.
Tokens en `src/app/globals.css`.

| Token | Valor | Uso |
|---|---|---|
| `orange` | `#F06021` | Acento principal: botones, resplandores, esferas 3D, resaltados |
| `jet` | `#202123` | Fondo base |
| `moonstone` | `#6B9CAA` | Acento secundario: etiquetas ("Nuevo"), tarjetas, foco, palabras destacadas |
| `ink` | `#F5F3F0` | Texto principal sobre jet |

La tabla de abajo es la paleta original del manual (piezas impresas, logo, redes).

## Colores (manual)
Base neutra (negro, blanco, grises con opacidad). El acento cálido se usa **con moderación**.

| Token | Valor | Uso |
|---|---|---|
| `--disor-black` | `#000000` | Fondo principal |
| `--disor-white` | `#FFFFFF` | Fondo / texto |
| `--disor-coral` | `#E40046` (Pantone 192 C) | "Coral vibrante": acento pleno cuando el gradiente no es viable |
| `--disor-gradient` | `linear-gradient(135deg, #F07B58 0%, #FE023F 50%, #FE7F2A 100%)` | Acento principal |
| Grises | `#1A1A1A #333 #4D4D4D #666 #808080 #999 #B3B3B3 #CCC #E6E6E6` | Escala neutra |

```css
:root {
  --disor-black: #000000;
  --disor-white: #ffffff;
  --disor-coral: #e40046;
  --disor-grad-1: #f07b58;
  --disor-grad-2: #fe023f;
  --disor-grad-3: #fe7f2a;
  --disor-gradient: linear-gradient(135deg, var(--disor-grad-1) 0%, var(--disor-grad-2) 50%, var(--disor-grad-3) 100%);
  --disor-gray-900: #1a1a1a; --disor-gray-800: #333333; --disor-gray-700: #4d4d4d;
  --disor-gray-600: #666666; --disor-gray-500: #808080; --disor-gray-400: #999999;
  --disor-gray-300: #b3b3b3; --disor-gray-200: #cccccc; --disor-gray-100: #e6e6e6;
}
```

**Combinaciones recomendadas** (elemento / fondo): blanco / gradiente · coral / negro ·
blanco / negro · gradiente / blanco.
**Texto en color**: negro o coral sobre blanco; blanco o coral sobre negro; blanco sobre gradiente
o sobre coral. Evitar brillante sobre brillante u oscuro sobre oscuro.
**Resaltado**: destacar palabras con un color más brillante que el resto (coral sobre texto blanco
en fondo negro; negro sobre texto gris oscuro en fondo blanco).

## Tipografía
**Helvetica Now Display** para todo (titulares y párrafos). Pesos: Regular, Bold, ExtraBold.

| Nivel | Peso | Tamaño de ejemplo | Interlineado | Tracking |
|---|---|---|---|---|
| Ultra headline (eslóganes) | ExtraBold | 90 px | 100 % | -4 % (`-0.04em`) |
| Headline | ExtraBold | 52 px | 100 % | -4 % |
| Secondary headline | ExtraBold | 32 px | 110 % | -2 % |
| Párrafo | Regular | 16 px | 130 % | 0 |

- **No**: todo en mayúsculas, otra tipografía, texto sobre fondos con gradientes multicolor,
  combinaciones de color fuera de las recomendadas.
- ⚠️ Helvetica Now Display es comercial (Monotype): para la web hace falta licencia de webfont.
  Mientras tanto, usar un fallback: `"Helvetica Now Display", "Helvetica Neue", Helvetica, Arial, sans-serif`.
- ⚠️ Contradicción en el manual: el texto dice "los titulares se escriben siempre en minúsculas", pero
  todos los ejemplos usan Mayúscula Inicial En Cada Palabra. Hay que confirmar cuál aplica.

## Archivos de logo (public/brand/)
Reconstruidos a partir de la construcción del manual con `scripts/build-logos.mjs`.
| Archivo | Uso |
|---|---|
| `logo-white.svg` / `symbol-white.svg` | Blanco con puntos rojos, sobre negro |
| `logo-black.svg` / `symbol-black.svg` | Negro con puntos rojos, sobre blanco |
| `logo-mono-white.svg` / `symbol-mono-white.svg` | Todo blanco, sobre coral o gradiente |
| `logo-web.svg` / `symbol-web.svg` | Tinta `#F5F3F0` con puntos naranjas, sobre jet (la web) |
| `src/app/icon.svg` | Favicon |

## Assets que faltan en el repo
- SVG originales del diseñador (los actuales son una reconstrucción).
- Archivos de webfont con licencia (o la decisión de usar el fallback).
- Fotos y renders de portfolio.
