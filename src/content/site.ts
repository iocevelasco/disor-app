/**
 * Todo el copy de la web vive acá, para editarlo sin tocar componentes.
 * Fuente: manual de identidad (ver docs/brand.md).
 * Lo marcado como PLACEHOLDER no está en el manual y hay que confirmarlo o reemplazarlo.
 */

export const site = {
  name: "Disor",
  url: "https://www.disor.com", // dominio que aparece en el manual; confirmar
  description:
    "Disor es un estudio de diseño 3D multimedia, animación y desarrollo de software. Con una impronta líquida genera una sensación de ‘wow’ y un gran interés en quien lo consume.",
  // PLACEHOLDER: email de contacto real
  contactEmail: "hola@disor.com",
};

export const nav = [
  { label: "Servicios", href: "#servicios" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Estudio", href: "#estudio" },
  { label: "Filosofía", href: "#filosofia" },
  { label: "Contacto", href: "#contacto" },
];

export const hero = {
  eyebrow: "Estudio 3D, motion y software",
  title: ["Damos Vida", "Al Movimiento."],
  text: "Diseño 3D multimedia, animación y desarrollo de software con una impronta líquida.",
  primary: "Empezar un proyecto",
  secondary: "Ver servicios",
  feature: {
    label: "Nuevo",
    title: "Desarrollo de software",
    text: "Llevamos el movimiento a productos digitales: webs, apps y experiencias interactivas.",
  },
  facts: [
    { value: "3D", text: "Formas con profundidad, luz y textura." },
    { value: "360°", text: "De la idea al render y al código." },
  ],
  giant: "disor",
};

export const services = {
  title: "Del Frame Al Código, Todo Fluye.",
  text: "Animación, visuales y software conectados en un mismo lenguaje: el movimiento.",
  // PLACEHOLDER: confirmar servicios y descripciones.
  items: [
    {
      name: "Animación 3D",
      text: [
        "Modelado, texturizado, iluminación y render para piezas que capturan la atención desde el primer frame.",
        "Producto, personajes y escenas con la impronta líquida de la marca.",
      ],
    },
    {
      name: "Motion Design",
      text: [
        "Sistemas de movimiento para marcas: logos animados, transiciones y piezas para redes.",
        "Ritmo, fluidez y coherencia en cada punto de contacto.",
      ],
    },
    {
      name: "Visuales Multimedia",
      text: [
        "Contenido para campañas, eventos, pantallas y lanzamientos.",
        "Experiencias que van más allá de lo visual y tocan la emoción.",
      ],
    },
    {
      name: "Desarrollo De Software",
      isNew: true,
      text: [
        "Diseñamos y desarrollamos webs, aplicaciones y plataformas a medida.",
        "Integramos 3D y animación en interfaces rápidas, accesibles y fáciles de mantener.",
        "Del prototipo al producto en producción.",
      ],
    },
  ],
};

export type Project = {
  title: string;
  category: string; // ej. "Animación 3D", "Desarrollo de software"
  year?: string;
  image?: string; // ruta en public/, ej. "/portfolio/proyecto.jpg"
  href?: string;
};

export const portfolio = {
  title: "Portfolio",
  text: "Una selección de proyectos de 3D, motion y software.",
  // Vacío por ahora: al agregar proyectos acá, la sección los muestra en una grilla.
  projects: [] as Project[],
  empty: {
    title: "Estamos Preparando Nuestro Portfolio.",
    text: "Muy pronto vas a ver acá nuestros proyectos. Mientras tanto, contanos el tuyo.",
    cta: "Empezar un proyecto",
  },
};

export const studio = {
  label: "disor estudio",
  statement: [
    { text: "Damos Forma A Las Ideas " },
    { text: "Con Fluidez Y Profundidad,", accent: true },
    { text: " Y Las Convertimos En Experiencias Que Se Recuerdan." },
  ],
  text: "Disor provee diseño 3D multimedia y software a clientes diversos destacando la calidad estética.",
  side: "Valores",
  // Valores del manual (pág. 06). Las descripciones son PLACEHOLDER.
  cards: [
    { title: "Líquida", text: "Nos adaptamos a cada idea y la hacemos fluir.", tone: "orange" },
    { title: "Profesional", text: "Procesos claros y entregas cuidadas.", tone: "light" },
    { title: "Eficaz", text: "Cada frame y cada línea de código tienen un propósito.", tone: "moonstone" },
    { title: "Fresca", text: "Miradas nuevas para cada proyecto.", tone: "orange" },
    { title: "Proactiva", text: "Proponemos antes de que lo pidas.", tone: "light" },
    { title: "Animada", text: "El movimiento es nuestra forma de hablar.", tone: "moonstone" },
  ] as { title: string; text: string; tone: "orange" | "light" | "moonstone" }[],
};

export const philosophy = {
  label: "Filosofía",
  title: ["Lo Que Se Mueve,", "Se Recuerda."],
  process: {
    label: "Proceso",
    steps: ["Idea", "Diseño", "Animación", "Código"],
  },
  disciplines: {
    label: "Disciplinas",
    items: ["3D", "Motion", "Multimedia", "Software"],
  },
  paragraphs: [
    "Nuestra esencia líquida refleja la capacidad de adaptarnos y evolucionar según las necesidades de cada cliente.",
    "Cada creación es un proceso de transformación que añade profundidad, complejidad y calidez.",
    "Por eso no entregamos sólo productos: ofrecemos experiencias que se transforman, evolucionan y dejan una impresión duradera.",
  ],
  cta: "Empezar un proyecto",
};

export const contact = {
  title: "Si Se Puede Imaginar, Se Puede Animar.",
  text: "Y si se puede animar, se puede programar. Contanos tu idea.",
  giant: "movimiento",
};
