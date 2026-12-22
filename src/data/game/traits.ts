import type { TraitDef } from "./types";

/** Escala ordinal de conservação da IUCN, do menos ao mais ameaçado. */
export const CONSERVACAO_SCALE = ["LC", "NT", "VU", "EN", "CR", "EW"];

/**
 * Ordem das características no tabuleiro. Todos os slots são mostrados desde o
 * início; começam ocultos e vão acendendo conforme os chutes revelam.
 *
 * Grupos:
 *  - Universais: valem para qualquer reino.
 *  - "Animal-only": viram "não se aplica" fora de Animalia.
 *  - Ordinais/numéricos: dão dica de seta ↑/↓.
 */
// -----------------------------------------------------------------------------
// Traits do jogo de Fauna.
//
// Desde a virada para "só Animalia" (os patógenos/vetores foram para o Desafio
// Clínico), o conjunto foi enxugado para as características mais discriminantes e
// que existem para todo animal — evitando o antigo "muro de N/A". A única que
// pode dar N/A é `conservacao` (animais domésticos não são avaliados pela IUCN),
// mantida pelo mecanismo de seta ↑/↓.
//
// Não há mais "dica grátis": o tabuleiro começa 100% oculto.
// -----------------------------------------------------------------------------
export const TRAITS: TraitDef[] = [
  {
    key: "taxonomia",
    labelPt: "Taxonomia",
    labelEn: "Taxonomy",
    kind: "hierarchical",
    hintPt: "amarelo = mesmo ramo",
    hintEn: "yellow = same branch",
  },
  { key: "grupo", labelPt: "Grupo", labelEn: "Group", kind: "categorical" },
  { key: "habitat", labelPt: "Habitat", labelEn: "Habitat", kind: "categorical" },
  { key: "dieta", labelPt: "Dieta", labelEn: "Diet", kind: "categorical" },
  { key: "reproducao", labelPt: "Reprodução", labelEn: "Reproduction", kind: "categorical" },
  { key: "termorregulacao", labelPt: "Termorregulação", labelEn: "Thermoregulation", kind: "categorical" },
  { key: "revestimento", labelPt: "Revestimento", labelEn: "Body covering", kind: "categorical" },
  {
    key: "conservacao",
    labelPt: "Conservação (IUCN)",
    labelEn: "Conservation (IUCN)",
    kind: "ordinal",
    scale: CONSERVACAO_SCALE,
    hintPt: "seta = alvo mais/menos ameaçado",
    hintEn: "arrow = target more/less threatened",
  },
  {
    key: "massaKg",
    labelPt: "Massa corporal (kg)",
    labelEn: "Body mass (kg)",
    kind: "numeric",
    hintPt: "seta = alvo mais pesado/leve",
    hintEn: "arrow = target heavier/lighter",
  },
];
