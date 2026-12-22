// Glossário das características: descrição e valores possíveis de cada uma,
// exibidos na dialog de ajuda (botão "?"). Bilíngue (pt-br / en).
//
// Os valores listados são o vocabulário canônico do jogo — mantê-los em sincronia
// com os usados em `animals.ts` garante que a comparação e a ajuda batam.

export interface TraitValueInfo {
  value: string;
  glossPt: string;
  glossEn: string;
}

export interface TraitInfo {
  descPt: string;
  descEn: string;
  values: TraitValueInfo[];
  /** Nota extra (ex.: como a seta / o "mesmo ramo" funcionam). */
  notePt?: string;
  noteEn?: string;
}

const NA = {
  value: "N/A",
  glossPt: "Não se aplica ao grupo do organismo.",
  glossEn: "Not applicable to the organism's group.",
};

export const TRAIT_INFO: Record<string, TraitInfo> = {
  taxonomia: {
    descPt: "A classificação do organismo, do posto mais alto ao mais baixo: Filo › Classe › Ordem › Família.",
    descEn: "The organism's classification, from highest to lowest rank: Phylum › Class › Order › Family.",
    values: [],
    notePt: "Amarelo indica que o chute compartilha os primeiros postos com o alvo (mesmo ramo), mesmo que a família seja diferente.",
    noteEn: "Yellow means the guess shares the first ranks with the target (same branch), even if the family differs.",
  },
  grupo: {
    descPt: "O grupo biológico usual do organismo.",
    descEn: "The organism's common biological group.",
    values: [
      { value: "Mamífero", glossPt: "Vertebrado com glândulas mamárias e pelos.", glossEn: "Vertebrate with mammary glands and hair." },
      { value: "Ave", glossPt: "Vertebrado com penas.", glossEn: "Vertebrate with feathers." },
      { value: "Réptil", glossPt: "Vertebrado ectotérmico com escamas.", glossEn: "Ectothermic vertebrate with scales." },
      { value: "Anfíbio", glossPt: "Vertebrado de pele úmida, geralmente com metamorfose.", glossEn: "Moist-skinned vertebrate, usually with metamorphosis." },
      { value: "Peixe ósseo", glossPt: "Peixe com esqueleto ósseo (Actinopterygii).", glossEn: "Fish with a bony skeleton (Actinopterygii)." },
      { value: "Peixe cartilaginoso", glossPt: "Tubarões e raias (Chondrichthyes).", glossEn: "Sharks and rays (Chondrichthyes)." },
      { value: "Aracnídeo", glossPt: "Artrópode de 8 patas (ex.: tarântulas).", glossEn: "Eight-legged arthropod (e.g. tarantulas)." },
      { value: "Crustáceo", glossPt: "Artrópode geralmente aquático (ex.: siris, caranguejos).", glossEn: "Usually aquatic arthropod (e.g. crabs, shrimps)." },
      { value: "Molusco", glossPt: "Invertebrado de corpo mole (ex.: polvos, lulas).", glossEn: "Soft-bodied invertebrate (e.g. octopuses, squids)." },
    ],
  },
  reproducao: {
    descPt: "Como o organismo gera descendentes.",
    descEn: "How the organism produces offspring.",
    values: [
      { value: "Vivíparo", glossPt: "Embrião se desenvolve dentro da mãe; nascem filhotes.", glossEn: "Embryo develops inside the mother; live birth." },
      { value: "Ovíparo", glossPt: "Põe ovos; desenvolvimento fora do corpo.", glossEn: "Lays eggs; development outside the body." },
      { value: "Ovovivíparo", glossPt: "Ovos eclodem dentro da mãe.", glossEn: "Eggs hatch inside the mother." },
    ],
  },
  habitat: {
    descPt: "O ambiente onde o organismo vive.",
    descEn: "The environment where the organism lives.",
    values: [
      { value: "Terrestre", glossPt: "Vive em terra firme.", glossEn: "Lives on land." },
      { value: "Aéreo", glossPt: "Vida associada ao voo.", glossEn: "Life associated with flight." },
      { value: "Aquático (dulcícola)", glossPt: "Água doce.", glossEn: "Freshwater." },
      { value: "Aquático (marinho)", glossPt: "Água salgada.", glossEn: "Saltwater." },
    ],
  },
  dieta: {
    descPt: "O tipo de alimentação predominante.",
    descEn: "The predominant feeding type.",
    values: [
      { value: "Onívoro", glossPt: "Come de tudo (vegetal e animal).", glossEn: "Eats both plants and animals." },
      { value: "Carnívoro", glossPt: "Alimenta-se de outros animais.", glossEn: "Feeds on other animals." },
      { value: "Herbívoro", glossPt: "Alimenta-se de vegetais.", glossEn: "Feeds on plants." },
      { value: "Hematófago", glossPt: "Alimenta-se de sangue.", glossEn: "Feeds on blood." },
    ],
  },
  termorregulacao: {
    descPt: "Como o organismo regula a temperatura corporal.",
    descEn: "How the organism regulates body temperature.",
    values: [
      { value: "Endotérmico", glossPt: "Produz o próprio calor (\"sangue quente\").", glossEn: "Produces its own heat (\"warm-blooded\")." },
      { value: "Ectotérmico", glossPt: "Depende do ambiente (\"sangue frio\").", glossEn: "Depends on the environment (\"cold-blooded\")." },
    ],
  },
  revestimento: {
    descPt: "O que reveste o corpo.",
    descEn: "What covers the body.",
    values: [
      { value: "Pelos", glossPt: "Cobertura de pelos (mamíferos).", glossEn: "Hair covering (mammals)." },
      { value: "Penas", glossPt: "Penas (aves).", glossEn: "Feathers (birds)." },
      { value: "Escamas", glossPt: "Escamas (répteis, peixes).", glossEn: "Scales (reptiles, fish)." },
      { value: "Pele nua", glossPt: "Pele úmida sem anexos (anfíbios).", glossEn: "Bare moist skin (amphibians)." },
      { value: "Exoesqueleto quitinoso", glossPt: "Carapaça de quitina (artrópodes).", glossEn: "Chitin exoskeleton (arthropods)." },
    ],
  },
  conservacao: {
    descPt: "Categoria de risco de extinção segundo a Lista Vermelha da IUCN.",
    descEn: "Extinction-risk category per the IUCN Red List.",
    values: [
      { value: "LC", glossPt: "Pouco preocupante.", glossEn: "Least Concern." },
      { value: "NT", glossPt: "Quase ameaçada.", glossEn: "Near Threatened." },
      { value: "VU", glossPt: "Vulnerável.", glossEn: "Vulnerable." },
      { value: "EN", glossPt: "Em perigo.", glossEn: "Endangered." },
      { value: "CR", glossPt: "Criticamente em perigo.", glossEn: "Critically Endangered." },
      { value: "EW", glossPt: "Extinta na natureza (só sobrevive em cativeiro).", glossEn: "Extinct in the Wild (survives only in captivity)." },
      NA,
    ],
    notePt: "A seta indica se o alvo é mais (↑) ou menos (↓) ameaçado que o seu chute.",
    noteEn: "The arrow shows whether the target is more (↑) or less (↓) threatened than your guess.",
  },
  massaKg: {
    descPt: "Massa corporal aproximada do animal, em quilogramas.",
    descEn: "Approximate body mass of the animal, in kilograms.",
    values: [],
    notePt: "Verde quando o valor é próximo (±15%). A seta indica se o alvo é mais pesado (↑) ou mais leve (↓) que o seu chute.",
    noteEn: "Green when the value is close (±15%). The arrow shows whether the target is heavier (↑) or lighter (↓) than your guess.",
  },
};
