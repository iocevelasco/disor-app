/**
 * Todo el copy de la web vive acá, para editarlo sin tocar componentes.
 * Fuente: manual de identidad (ver docs/brand.md).
 * Lo marcado como PLACEHOLDER no está en el manual y hay que confirmarlo o reemplazarlo.
 */

export const site = {
  name: "Disor",
  url: "https://www.disor.com", // dominio que aparece en el manual; confirmar
  description:
    "Disor provee diseño 3D multimedia a clientes diversos destacando la calidad estética. Con una impronta líquida genera una sensación de ‘wow’ y un gran interés en quien lo consume.",
  // PLACEHOLDER: email de contacto real
  contactEmail: "hola@disor.com",
};

export const nav = [
  { label: "Manifiesto", href: "#manifiesto" },
  { label: "Valores", href: "#valores" },
  { label: "Trabajo", href: "#trabajo" },
  { label: "Contacto", href: "#contacto" },
];

export const hero = {
  eyebrow: "Estudio de diseño 3D multimedia",
  // Titular 08 del manual. `highlight` va en coral (regla de "Resaltado").
  lead: "No Renderizamos Frames,",
  highlight: "Esculpimos Momentos.",
  particleWord: "movimiento",
};

/** Manifiesto (pág. 05). `strong: true` = blanco; el resto en gris. */
export const manifesto: { text: string; strong?: boolean }[] = [
  { text: "Disor provee " },
  { text: "diseño 3D multimedia", strong: true },
  { text: " a " },
  { text: "clientes diversos", strong: true },
  { text: " destacando la " },
  { text: "calidad estética.", strong: true },
  { text: " Con una " },
  { text: "impronta líquida genera", strong: true },
  { text: " una sensación de " },
  { text: "‘wow’", strong: true },
  { text: " y un gran " },
  { text: "interés", strong: true },
  { text: " en quien lo consume." },
];

/** Overview (pág. 04). */
export const essence = {
  title: "Fluidez, Profundidad Y Transformación.",
  paragraphs: [
    "Nuestra esencia líquida refleja la capacidad de adaptarnos y evolucionar según las necesidades y deseos de cada cliente, creando experiencias visuales que no solo capturan la atención, sino que transforman la percepción.",
    "Cada creación es un proceso de transformación que añade profundidad, complejidad y calidez, envolviendo al espectador en una experiencia que va más allá de lo visual.",
  ],
};

/** Valores de marca (pág. 06). Las descripciones son PLACEHOLDER (el manual sólo da los nombres). */
export const values = [
  { name: "Líquida", text: "Nos adaptamos a cada idea y la hacemos fluir." },
  { name: "Fresca", text: "Miradas nuevas para cada proyecto." },
  { name: "Profesional", text: "Procesos claros y entregas cuidadas." },
  { name: "Eficaz", text: "Cada frame tiene un propósito." },
  { name: "Proactiva", text: "Proponemos antes de que lo pidas." },
  { name: "Animada", text: "El movimiento es nuestra forma de hablar." },
];

/** Cómo / Para qué (afiche de marca, pág. 15). */
export const how = {
  como: ["Líquida", "Movimiento", "Estética"],
  paraQue: ["Conmover", "Interés", "Satisfacción"],
};

/** PLACEHOLDER: proyectos reales del portfolio. */
export const work = [
  { title: "Proyecto 01", category: "Animación 3D" },
  { title: "Proyecto 02", category: "Motion design" },
  { title: "Proyecto 03", category: "Visual multimedia" },
  { title: "Proyecto 04", category: "Producto 3D" },
];

/** Titulares aprobados (pág. 07), usados en la cinta animada. */
export const headlines = [
  "Animamos Ideas, Impulsamos Historias.",
  "El Futuro Se Mueve. Nosotros Lo Animamos.",
  "Movimiento Que Transforma.",
  "Damos Vida Al Movimiento.",
  "El 3D Es Nuestro Idioma, El Movimiento Nuestra Firma.",
  "El Futuro Es Animado, Y Nosotros Lo Diseñamos.",
];

export const cta = {
  title: "Si Se Puede Imaginar, Se Puede Animar.",
  text: "Contanos tu idea y la llevamos al movimiento.",
  button: "Escribinos",
};
