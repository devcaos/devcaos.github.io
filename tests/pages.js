// The two language versions of the page. Every spec loops over this list, so each scenario is
// checked in Spanish (`/`) and in English (`/en/`). `t` holds the visible texts that differ.
export const pages = [
  {
    lang: "es",
    path: "/",
    canonical: "https://devcaos.github.io/",
    t: {
      studies: "Desarrollo de Aplicaciones Multiplataforma",
      goal: "prácticas",
      nav: "Secciones",
      projects: "Proyectos",
      skills: "Tecnologías",
      contact: "Contacto",
      challenge: "Reto técnico:",
      code: "Código",
      demo: "Demo",
      video: "Vídeo",
      of: "de",
      english: "Inglés C1 acreditado",
      university: "CEALM, Universidad de Jaén",
      ai: "agentes de IA",
      ogDescription: /prácticas/,
      ogLocale: "es_ES",
    },
  },
];

export const downloadName = "CV-Luis-Miguel-Castel-Osuna.pdf";
