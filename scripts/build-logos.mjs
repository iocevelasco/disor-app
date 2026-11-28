// Genera los SVG del logotipo y el símbolo de Disor en public/brand/ y el favicon.
// Geometría basada en la "Construcción del logotipo" del manual (pág. 13).
// Uso: node scripts/build-logos.mjs
import { mkdirSync, writeFileSync } from "node:fs";

// --- Símbolo: anillo (Ø 110) con hueco en forma de gota/iris y dos puntos. Centro en (0,0).
const R_OUT = 55;
// Hueco: círculo grande (R 37, centro x=4) con muesca circular a la izquierda (r 14, centro x=-32)
// y dos empalmes de r 14 tangentes a ambos (los dos "3X" del manual).
const bean =
  "M-19.26 -28.78A37 37 0 1 1 -19.26 28.78A14 14 0 0 1 -21.23 8.94" +
  "A14 14 0 0 0 -21.23 -8.94A14 14 0 0 1 -19.26 -28.78Z";
const ring = `M${R_OUT} 0A${R_OUT} ${R_OUT} 0 1 1 ${-R_OUT} 0A${R_OUT} ${R_OUT} 0 1 1 ${R_OUT} 0Z`;
const dots = [
  { cx: 9, cy: 0, r: 7.5 },
  { cx: 25.5, cy: 0, r: 3.6 },
];

// --- Letras (alto de mayúscula 96, asta 21), estilo geométrico bold.
const D = "M0 0H44C75 0 94 19 94 48C94 77 75 96 44 96H0Z M21 18V78H42C61 78 72 67 72 48C72 29 61 18 42 18Z";
const I = "M0 0H21V96H0Z";
// S como trazo grueso (centro del trazo + stroke-width 19).
const S_STROKE = "M56.5 27C55 15 46 10.5 33 10.5C19.5 10.5 10.5 16.5 10.5 26.5C10.5 37 19 41 33 45C48 49 56.5 54.5 56.5 68C56.5 79.5 47 85.5 33 85.5C18 85.5 9.5 79 7.5 66";
const R = "M0 0H42C61 0 72 12 72 29C72 43 64 52 52 55L75 96H52L31 58H21V96H0Z M21 18V40H40C48 40 51 35 51 29C51 23 48 18 40 18Z";

// Posiciones horizontales (espaciados 2/3X, 2/3X, 1/3X, 2/3X del manual, con X = 10).
const X = { D: 0, I: 101, S: 129, O: 254.5, R: 316.5 };
const WIDTH = 391.5;

function symbolGroup({ fg, dot, holeFill }) {
  // holeFill: color del hueco si hace falta pintarlo (null = transparente, se ve el fondo).
  const hole = holeFill ? `<path d="${bean}" fill="${holeFill}"/>` : "";
  return (
    `<path fill-rule="evenodd" d="${ring} ${bean}" fill="${fg}"/>${hole}` +
    dots.map((d) => `<circle cx="${d.cx}" cy="${d.cy}" r="${d.r}" fill="${dot}"/>`).join("")
  );
}

function defs(dotColor) {
  if (!dotColor.startsWith("url(")) return "";
  return `<defs><radialGradient id="dot" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ff6f8c"/><stop offset=".55" stop-color="#e40046"/><stop offset="1" stop-color="#a1002f"/></radialGradient></defs>`;
}

function logoSvg({ fg, dot, holeFill = null, title = "Disor" }) {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -8 ${WIDTH + 2} 112" role="img" aria-label="${title}">` +
    `<title>${title}</title>${defs(dot)}` +
    `<path transform="translate(${X.D} 0)" fill-rule="evenodd" d="${D}" fill="${fg}"/>` +
    `<path transform="translate(${X.I} 0)" d="${I}" fill="${fg}"/>` +
    `<path transform="translate(${X.S} 0)" d="${S_STROKE}" fill="none" stroke="${fg}" stroke-width="21"/>` +
    `<g transform="translate(${X.O} 48)">${symbolGroup({ fg, dot, holeFill })}</g>` +
    `<path transform="translate(${X.R} 0)" fill-rule="evenodd" d="${R}" fill="${fg}"/>` +
    `</svg>\n`
  );
}

function symbolSvg({ fg, dot, holeFill = null, bg = null, title = "Disor" }) {
  const back = bg ? `<circle r="64" fill="${bg}"/>` : "";
  const size = bg ? 64 : 56;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-size} ${-size} ${size * 2} ${size * 2}" role="img" aria-label="${title}">` +
    `<title>${title}</title>${defs(dot)}${back}${symbolGroup({ fg, dot, holeFill })}</svg>\n`
  );
}

const RED = "url(#dot)";
const WEB = { ink: "#f5f3f0", jet: "#202123", orange: "#f06021" };

const files = {
  // Versiones del manual (pág. 10 y 12)
  "public/brand/logo-white.svg": logoSvg({ fg: "#ffffff", dot: RED }), // sobre negro
  "public/brand/logo-black.svg": logoSvg({ fg: "#000000", dot: RED }), // sobre blanco
  "public/brand/logo-mono-white.svg": logoSvg({ fg: "#ffffff", dot: "#ffffff" }), // sobre coral / gradiente
  "public/brand/symbol-white.svg": symbolSvg({ fg: "#ffffff", dot: RED }),
  "public/brand/symbol-black.svg": symbolSvg({ fg: "#000000", dot: RED }),
  "public/brand/symbol-mono-white.svg": symbolSvg({ fg: "#ffffff", dot: "#ffffff" }),
  // Versiones web (paleta Orange / Jet / Moonstone)
  "public/brand/logo-web.svg": logoSvg({ fg: WEB.ink, dot: WEB.orange }),
  "public/brand/symbol-web.svg": symbolSvg({ fg: WEB.ink, dot: WEB.orange }),
  // Favicon (Next.js lo toma de src/app/icon.svg)
  "src/app/icon.svg": symbolSvg({ fg: WEB.ink, dot: WEB.orange, holeFill: WEB.jet, bg: WEB.jet }),
};

mkdirSync("public/brand", { recursive: true });
for (const [path, svg] of Object.entries(files)) {
  writeFileSync(path, svg);
  console.log("✓", path);
}
