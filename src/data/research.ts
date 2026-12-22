// Publications and conference presentations shown on /research.
// Each text field that differs between languages has an `en` / `ptBr` pair;
// paper titles are kept in the language they were published in.

export type Localized = { en: string; ptBr: string };

export type ResearchLinkKind = "doi" | "pdf" | "proceedings" | "issue" | "program" | "website";

export interface ResearchLink {
  kind: ResearchLinkKind;
  href: string;
}

export interface License {
  name: string;
  href: string;
}

/**
 * A PDF of the article served from this site, cut from a larger volume.
 * The pages are reproduced unchanged; credit and license are shown next to
 * the download link, never added inside the PDF (the ND licenses forbid
 * modifying it).
 */
export interface HostedPdf {
  href: string;
  /** Pages of the original volume the file reproduces, e.g. "304–315". */
  pages: string;
  /** Where the pages come from, e.g. "RISTI No. E66 (02/2024)". */
  source: Localized;
  /** Official page of the original volume. */
  sourceHref: string;
}

export type ResearchCategory = "journal" | "international" | "national";

export interface ResearchEntry {
  id: string;
  category: ResearchCategory;
  /** Paper title, or the event name when no paper title is known. */
  title?: string;
  authors?: string[];
  /** Short name of the venue, e.g. "SBSeg 2024". */
  venueShort: string;
  /** Full name of the venue. */
  venue: Localized;
  location: Localized;
  date: Localized;
  /** Extra bibliographic detail: volume, pages, ISBN, etc. */
  details?: Localized;
  openAccess?: boolean;
  award?: Localized;
  note?: Localized;
  /** License of the published version, when the publisher states one. */
  license?: License;
  /** Rights / credit line as the publisher prints it (copyright holder, or editor and publisher). */
  credit?: Localized;
  hostedPdf?: HostedPdf;
  links: ResearchLink[];
}

const AUTHORS = ["João Tito do Nascimento Silva", "Felipe Z. da N. Costa", "João J. C. Gondim"];

/** Name used to highlight the site owner in author lists. */
export const SELF_AUTHOR = "João Tito do Nascimento Silva";

export const researchEntries: ResearchEntry[] = [
  {
    id: "jbcs-2026",
    category: "journal",
    title: "A scheme based on Proof-of-Download blockchain for Digital Rights Management and Traitor Detection",
    authors: AUTHORS,
    venueShort: "JBCS",
    venue: {
      en: "Journal of the Brazilian Computer Society",
      ptBr: "Journal of the Brazilian Computer Society (Sociedade Brasileira de Computação)",
    },
    location: { en: "Brazilian Computer Society (SBC)", ptBr: "Sociedade Brasileira de Computação (SBC)" },
    date: { en: "April 2026", ptBr: "Abril de 2026" },
    details: { en: "Vol. 32, No. 1, pp. 715–732", ptBr: "Vol. 32, nº 1, pp. 715–732" },
    openAccess: true,
    license: { name: "CC BY 4.0", href: "https://creativecommons.org/licenses/by/4.0/" },
    credit: {
      en: "© 2026 João Tito do Nascimento Silva, Felipe Z. da N. Costa, João Gondim",
      ptBr: "© 2026 João Tito do Nascimento Silva, Felipe Z. da N. Costa, João Gondim",
    },
    links: [
      { kind: "doi", href: "https://doi.org/10.5753/jbcs.2026.5568" },
      { kind: "pdf", href: "https://journals-sol.sbc.org.br/index.php/jbcs/article/view/5568/3937" },
    ],
  },
  {
    id: "recsi-2024",
    category: "international",
    title: "Cryptographic protocols for Digital Rights Management using Proof of Download Blockchains",
    authors: AUTHORS,
    venueShort: "RECSI 2024",
    venue: {
      en: "XVIII Reunión Española sobre Criptología y Seguridad de la Información",
      ptBr: "XVIII Reunión Española sobre Criptología y Seguridad de la Información",
    },
    location: { en: "León, Spain", ptBr: "León, Espanha" },
    date: { en: "October 23–25, 2024", ptBr: "23 a 25 de outubro de 2024" },
    details: {
      en: "Proceedings pp. 147–152 · Universidad de León, 2025 · ISBN 978-84-19682-95-6",
      ptBr: "Anais pp. 147–152 · Universidad de León, 2025 · ISBN 978-84-19682-95-6",
    },
    openAccess: true,
    license: { name: "CC BY-NC-ND 4.0", href: "https://creativecommons.org/licenses/by-nc-nd/4.0/" },
    credit: {
      en: "Adriana Suárez Corona (ed.) · Universidad de León, Servicio de Publicaciones",
      ptBr: "Adriana Suárez Corona (ed.) · Universidad de León, Servicio de Publicaciones",
    },
    hostedPdf: {
      href: "/papers/silva-costa-gondim-2024-recsi.pdf",
      pages: "147–152",
      source: {
        en: "Proceedings of the XVIII RECSI (Universidad de León, 2025)",
        ptBr: "Anais da XVIII RECSI (Universidad de León, 2025)",
      },
      sourceHref: "https://buleria.unileon.es/handle/10612/24551",
    },
    links: [
      { kind: "proceedings", href: "https://buleria.unileon.es/handle/10612/24551" },
      { kind: "program", href: "https://congresos.unileon.es/recsi2024/programa/" },
    ],
  },
  {
    id: "icits-2024",
    category: "international",
    title:
      "Esquemas de Gestão de Direitos Digitais (Digital Rights Management) e Detecção de Traidor (Traitor Detection) baseados em Blockchain com Proof-of-Download",
    authors: AUTHORS,
    venueShort: "ICITS 2024",
    venue: {
      en: "International Conference on Information Technology & Systems",
      ptBr: "Conferência Internacional de Tecnologia da Informação e Sistemas",
    },
    location: {
      en: "Universidad de La Frontera, Temuco, Chile",
      ptBr: "Universidad de La Frontera, Temuco, Chile",
    },
    date: { en: "January 24–26, 2024", ptBr: "24 a 26 de janeiro de 2024" },
    details: {
      en: "Published in RISTI – Iberian Journal of Information Systems and Technologies, No. E66 (02/2024), pp. 304–315 · ISSN 1646-9895",
      ptBr: "Publicado na RISTI – Revista Ibérica de Sistemas e Tecnologias de Informação, nº E66 (02/2024), pp. 304–315 · ISSN 1646-9895",
    },
    openAccess: true,
    // RISTI states it is distributed under "the most restrictive Creative
    // Commons License" (download and share with credit, no modification, no
    // commercial use); some indexes list looser variants, so we follow this one.
    license: { name: "CC BY-NC-ND 4.0", href: "https://creativecommons.org/licenses/by-nc-nd/4.0/" },
    credit: { en: "© RISTI 2024", ptBr: "© RISTI 2024" },
    hostedPdf: {
      href: "/papers/silva-costa-gondim-2024-risti-e66.pdf",
      pages: "304–315",
      source: {
        en: "RISTI – Iberian Journal of Information Systems and Technologies, No. E66 (02/2024)",
        ptBr: "RISTI – Revista Ibérica de Sistemas e Tecnologias de Informação, nº E66 (02/2024)",
      },
      sourceHref: "https://risti.xyz/issues/ristie66.pdf",
    },
    links: [
      // Full-issue PDF; the fragment jumps to the article's first page.
      { kind: "issue", href: "https://risti.xyz/issues/ristie66.pdf#page=319" },
      { kind: "website", href: "https://icits.me/2024/" },
      { kind: "program", href: "https://icits.me/2024/programicits24.pdf" },
    ],
  },
  {
    id: "sbseg-2024",
    category: "national",
    title: "Um esquema baseado em blockchain por Proof-of-Download para gerenciamento de direitos digitais e detecção de traidores",
    authors: AUTHORS,
    venueShort: "SBSeg 2024",
    venue: {
      en: "XXIV Brazilian Symposium on Information and Computational Systems Security",
      ptBr: "XXIV Simpósio Brasileiro de Segurança da Informação e de Sistemas Computacionais",
    },
    location: { en: "ITA, São José dos Campos, SP, Brazil", ptBr: "ITA, São José dos Campos, SP, Brasil" },
    date: { en: "September 16–19, 2024", ptBr: "16 a 19 de setembro de 2024" },
    details: { en: "Proceedings pp. 632–645", ptBr: "Anais pp. 632–645" },
    openAccess: true,
    links: [
      { kind: "doi", href: "https://doi.org/10.5753/sbseg.2024.241759" },
      { kind: "pdf", href: "https://sol.sbc.org.br/index.php/sbseg/article/view/30054/29861" },
      { kind: "website", href: "https://sbseg2024.ita.br/en/" },
    ],
  },
  {
    id: "wpos-2024",
    category: "national",
    venueShort: "WPOS 2024",
    venue: {
      en: "Graduate Research Workshop — Department of Computer Science (CIC/UnB)",
      ptBr: "Workshop de Pós-Graduação — Departamento de Ciência da Computação (CIC/UnB)",
    },
    location: { en: "University of Brasília, Brasília, DF, Brazil", ptBr: "Universidade de Brasília, Brasília, DF, Brasil" },
    date: { en: "2024", ptBr: "2024" },
    links: [],
  },
  {
    id: "wpos-2023",
    category: "national",
    venueShort: "WPOS 2023",
    venue: {
      en: "Graduate Research Workshop — Department of Computer Science (CIC/UnB)",
      ptBr: "Workshop de Pós-Graduação — Departamento de Ciência da Computação (CIC/UnB)",
    },
    location: { en: "University of Brasília, Brasília, DF, Brazil", ptBr: "Universidade de Brasília, Brasília, DF, Brasil" },
    date: { en: "2023", ptBr: "2023" },
    award: { en: "Best Paper Award", ptBr: "Prêmio de Melhor Artigo" },
    links: [],
  },
];
