// -----------------------------------------------------------------------------
// Conteúdo da "ferramenta de estudo" (páginas /estudo/...).
//
// Descrições técnicas e explicativas de cada animal e de cada caso clínico, para
// aprender FORA do jogo. Propositalmente NÃO reproduzem o tabuleiro de
// características do jogo — são textos corridos, não gabaritos.
//
// Bilíngue (pt / en). Curadoria: revisar antes de publicar mudanças.
// -----------------------------------------------------------------------------

export interface Descricao {
  pt: string;
  en: string;
}

export const ANIMAL_DESCRICOES: Record<string, Descricao> = {
  cao: {
    pt: "Mamífero carnívoro domesticado há mais de 15 mil anos a partir do lobo-cinzento. É o principal paciente da clínica de pequenos animais, com enorme variação de porte e temperamento entre raças, e atua como reservatório ou sentinela de diversas zoonoses (raiva, leptospirose, leishmaniose).",
    en: "A carnivoran mammal domesticated over 15,000 years ago from the gray wolf. It is the mainstay patient of small-animal practice, with enormous variation in size and temperament across breeds, and serves as a reservoir or sentinel for several zoonoses (rabies, leptospirosis, leishmaniasis).",
  },
  gato: {
    pt: "Felino doméstico de hábito predador solitário e carnívoro estrito, dependente de nutrientes como a taurina. Clinicamente relevante por doenças próprias (PIF, panleucopenia, complexo respiratório) e por zoonoses como a esporotricose e a toxoplasmose.",
    en: "A domestic felid, a solitary predator and strict carnivore dependent on nutrients such as taurine. Clinically important for its own diseases (FIP, panleukopenia, the respiratory complex) and for zoonoses such as sporotrichosis and toxoplasmosis.",
  },
  bovino: {
    pt: "Ruminante de produção domesticado do auroque, base da pecuária de corte e leite. Seu estômago de quatro compartimentos permite aproveitar forragens fibrosas por fermentação microbiana; é alvo central de programas sanitários (febre aftosa, brucelose, tuberculose).",
    en: "A production ruminant domesticated from the aurochs, the backbone of beef and dairy farming. Its four-compartment stomach allows use of fibrous forage through microbial fermentation; it is a central target of animal-health programs (foot-and-mouth disease, brucellosis, tuberculosis).",
  },
  cavalo: {
    pt: "Perissodáctilo de fermentação no intestino grosso (ceco), atleta e animal de trabalho. Sensível a distúrbios digestivos (cólica) e a enfermidades de notificação como mormo e anemia infecciosa equina.",
    en: "A perissodactyl with hindgut (cecal) fermentation, an athlete and working animal. It is prone to digestive disorders (colic) and to notifiable diseases such as glanders and equine infectious anemia.",
  },
  galinha: {
    pt: "Ave doméstica derivada do galo-vermelho asiático, base da avicultura mundial de corte e postura. Espécie-chave na vigilância de doenças de alto impacto econômico e zoonótico, como a influenza aviária e a doença de Newcastle.",
    en: "A domestic fowl derived from the Asian red junglefowl, the foundation of global meat and egg poultry farming. A key species in the surveillance of high-impact economic and zoonotic diseases such as avian influenza and Newcastle disease.",
  },
  "morcego-vampiro": {
    pt: "Único mamífero hematófago obrigatório das Américas, alimenta-se de sangue com auxílio de anticoagulantes salivares. É o principal transmissor da raiva dos herbívoros no Brasil, com grande impacto na pecuária.",
    en: "The only obligate blood-feeding mammal of the Americas, feeding on blood with the aid of salivary anticoagulants. It is the main transmitter of herbivore rabies in Brazil, with major impact on livestock.",
  },
  jararaca: {
    pt: "Serpente peçonhenta da família Viperidae, responsável pela maioria dos acidentes ofídicos no Brasil. Seu veneno é proteolítico e coagulante, causando lesão local intensa e distúrbios de coagulação; é vivípara.",
    en: "A venomous pit viper (Viperidae) responsible for most snakebite accidents in Brazil. Its venom is proteolytic and coagulant, causing intense local injury and clotting disorders; it is viviparous.",
  },
  "sapo-cururu": {
    pt: "Anfíbio anuro de grande porte com glândulas paratoides que secretam bufotoxinas cardioativas, causa comum de intoxicação em cães. Introduzido em várias regiões do mundo, tornou-se espécie invasora problemática.",
    en: "A large toad with parotoid glands that secrete cardioactive bufotoxins, a common cause of poisoning in dogs. Introduced to several regions of the world, it has become a problematic invasive species.",
  },
  tilapia: {
    pt: "Peixe ósseo de água doce originário da África, um dos mais cultivados na piscicultura por seu crescimento rápido e rusticidade. Amplamente usado em sistemas de produção intensiva no Brasil.",
    en: "A freshwater bony fish native to Africa, one of the most farmed in aquaculture for its fast growth and hardiness. Widely used in intensive production systems in Brazil.",
  },
  "tubarao-azul": {
    pt: "Peixe cartilaginoso pelágico e cosmopolita, de corpo hidrodinâmico e hábitos migratórios. Como muitos elasmobrânquios, tem crescimento lento e baixa taxa reprodutiva, o que o torna vulnerável à sobrepesca.",
    en: "A pelagic, cosmopolitan cartilaginous fish with a streamlined body and migratory habits. Like many elasmobranchs, it grows slowly and reproduces at a low rate, making it vulnerable to overfishing.",
  },
  coelho: {
    pt: "Lagomorfo de fermentação cecal que pratica cecotrofia (reingestão de fezes moles ricas em nutrientes). Popular como pet e animal de produção, exige dieta rica em fibra para a saúde digestiva e dentária.",
    en: "A lagomorph with cecal fermentation that practices cecotrophy (reingesting nutrient-rich soft feces). Popular as a pet and production animal, it needs a high-fiber diet for digestive and dental health.",
  },
  hamster: {
    pt: "Pequeno roedor noturno com bolsas jugais para transporte de alimento, comum como pet. De vida curta, é propenso a problemas dentários e a neoplasias.",
    en: "A small nocturnal rodent with cheek pouches for carrying food, common as a pet. Short-lived, it is prone to dental problems and neoplasia.",
  },
  calopsita: {
    pt: "Pequeno psitacídeo australiano da família das cacatuas, reconhecido pelo topete e pelas manchas faciais. Sociável e vocal, é uma das aves de companhia mais populares.",
    en: "A small Australian parrot of the cockatoo family, recognized by its crest and facial patches. Sociable and vocal, it is one of the most popular companion birds.",
  },
  iguana: {
    pt: "Lagarto herbívoro arborícola de grande porte, com crista dorsal e barbela desenvolvidas. Popular na criação de répteis, requer alta umidade, radiação UVB e dieta vegetal para prevenir doença óssea metabólica.",
    en: "A large arboreal herbivorous lizard with a well-developed dorsal crest and dewlap. Popular in reptile keeping, it requires high humidity, UVB radiation and a plant-based diet to prevent metabolic bone disease.",
  },
  betta: {
    pt: "Peixe ósseo de água doce do Sudeste Asiático, dotado do órgão labirinto que permite respirar ar atmosférico. Os machos são territoriais e exibem nadadeiras exuberantes, o que o tornou popular em aquarismo.",
    en: "A freshwater bony fish from Southeast Asia with a labyrinth organ that lets it breathe atmospheric air. Males are territorial and display flamboyant fins, making it a popular aquarium fish.",
  },
  "lobo-guara": {
    pt: "Maior canídeo da América do Sul, de pernas longas adaptadas à visão sobre o capim do Cerrado, com dieta onívora e forte dependência da fruta lobeira. Solitário e ameaçado pela perda de habitat e atropelamentos.",
    en: "The largest canid of South America, with long legs adapted to seeing over the Cerrado grass, an omnivorous diet and strong reliance on the 'lobeira' fruit. Solitary and threatened by habitat loss and roadkill.",
  },
  "tamandua-bandeira": {
    pt: "Mamífero mirmecófago sem dentes, que usa a língua longa e as garras potentes para explorar cupinzeiros e formigueiros. Emblema do Cerrado, é bastante afetado por queimadas e atropelamentos.",
    en: "A toothless ant-eating mammal that uses its long tongue and powerful claws to raid termite mounds and anthills. An emblem of the Cerrado, it is heavily affected by wildfires and roadkill.",
  },
  "tatu-canastra": {
    pt: "O maior dos tatus, escavador noturno que constrói tocas usadas por dezenas de outras espécies, atuando como engenheiro do ecossistema. Raro e de reprodução lenta, é classificado como vulnerável.",
    en: "The largest of the armadillos, a nocturnal digger whose burrows are used by dozens of other species, acting as an ecosystem engineer. Rare and slow-breeding, it is classified as vulnerable.",
  },
  seriema: {
    pt: "Ave campestre de pernas longas e hábito predominantemente terrestre, predadora de insetos e pequenos vertebrados, inclusive serpentes. Conhecida pelo canto alto e característico do cerrado.",
    en: "A long-legged grassland bird, largely terrestrial, that preys on insects and small vertebrates, including snakes. Known for its loud, characteristic call across the cerrado.",
  },
  jabuti: {
    pt: "Quelônio terrestre de vida longa e crescimento lento, herbívoro e frugívoro, importante dispersor de sementes na floresta. Muito procurado como pet, o que alimenta o tráfico de animais silvestres.",
    en: "A long-lived, slow-growing land tortoise, herbivorous and frugivorous, an important seed disperser in the forest. Much sought as a pet, which fuels wildlife trafficking.",
  },
  "onca-pintada": {
    pt: "Maior felino das Américas e predador de topo, com a mordida proporcionalmente mais potente entre os grandes gatos, capaz de perfurar carapaças e crânios. Indicadora da saúde de biomas como Pantanal e Amazônia.",
    en: "The largest cat of the Americas and an apex predator, with proportionally the most powerful bite among big cats, able to pierce shells and skulls. An indicator of the health of biomes such as the Pantanal and Amazon.",
  },
  "boto-cor-de-rosa": {
    pt: "Golfinho de água doce da Amazônia, com pescoço flexível e focinho longo adaptados a caçar entre a vegetação alagada. Envolto em lendas regionais, é ameaçado por pesca e degradação dos rios.",
    en: "An Amazonian freshwater dolphin with a flexible neck and long snout adapted to hunting among flooded vegetation. Surrounded by regional legends, it is threatened by fishing and river degradation.",
  },
  "arara-azul": {
    pt: "A maior arara do mundo, de plumagem azul-cobalto, cujo bico poderoso quebra cocos de palmeiras dos quais depende para se alimentar. Recuperou-se de forte declínio graças a programas de conservação.",
    en: "The largest macaw in the world, with cobalt-blue plumage, whose powerful beak cracks the palm nuts it depends on for food. It has recovered from a steep decline thanks to conservation programs.",
  },
  sucuri: {
    pt: "Serpente constritora não peçonhenta, entre as maiores do mundo, de hábitos aquáticos nas bacias amazônica e do Pantanal. Mata a presa por constrição e pode consumir vertebrados de grande porte.",
    en: "A non-venomous constrictor snake, among the largest in the world, with aquatic habits in the Amazon and Pantanal basins. It kills prey by constriction and can consume large vertebrates.",
  },
  pirarucu: {
    pt: "Um dos maiores peixes de água doce do mundo, respira ar atmosférico por uma bexiga natatória modificada e precisa subir à superfície. Recurso pesqueiro importante na Amazônia, sujeito a manejo para evitar sobrepesca.",
    en: "One of the largest freshwater fish in the world, it breathes atmospheric air through a modified swim bladder and must surface. An important fishery resource in the Amazon, subject to management to prevent overfishing.",
  },
  "tartaruga-verde": {
    pt: "Tartaruga marinha que, na fase adulta, torna-se predominantemente herbívora, pastando algas e capins marinhos. Migra longas distâncias entre áreas de alimentação e praias de desova.",
    en: "A sea turtle that becomes predominantly herbivorous as an adult, grazing on algae and seagrass. It migrates long distances between feeding grounds and nesting beaches.",
  },
  golfinho: {
    pt: "Cetáceo marinho de grande inteligência e vida social complexa, que usa ecolocalização para caçar. Amplamente estudado, serve de sentinela da saúde dos oceanos.",
    en: "A highly intelligent marine cetacean with complex social life that uses echolocation to hunt. Widely studied, it serves as a sentinel of ocean health.",
  },
  "pinguim-magalhaes": {
    pt: "Ave marinha não voadora do sul da América do Sul, com asas transformadas em nadadeiras para o mergulho. Aparece regularmente nas praias do Sudeste brasileiro durante o inverno, muitas vezes debilitada.",
    en: "A flightless seabird of southern South America, with wings turned into flippers for diving. It appears regularly on southeastern Brazilian beaches in winter, often debilitated.",
  },
  polvo: {
    pt: "Molusco cefalópode de notável inteligência, com oito braços dotados de ventosas, capacidade de camuflagem e corpo mole sem esqueleto. Sistema nervoso altamente desenvolvido e comportamento resolutivo.",
    en: "A cephalopod mollusk of remarkable intelligence, with eight suckered arms, camouflage ability and a soft, skeletonless body. It has a highly developed nervous system and problem-solving behavior.",
  },
  "siri-azul": {
    pt: "Crustáceo decápode estuarino e marinho, nadador ágil graças ao último par de patas em forma de remo. Importante recurso pesqueiro costeiro.",
    en: "An estuarine and marine decapod crustacean, an agile swimmer thanks to its paddle-shaped last pair of legs. An important coastal fishery resource.",
  },
  cascavel: {
    pt: "Serpente peçonhenta com o guizo característico na ponta da cauda; seu veneno tem ação neurotóxica e miotóxica, podendo causar paralisia e lesão renal. Segunda causa mais grave de acidentes ofídicos no Brasil.",
    en: "A venomous rattlesnake with the characteristic rattle at the tail tip; its venom is neurotoxic and myotoxic, potentially causing paralysis and kidney injury. The second most severe cause of snakebite in Brazil.",
  },
  "tartaruga-cabecuda": {
    pt: "Tartaruga marinha de cabeça robusta e mandíbulas fortes, adaptadas a triturar presas de casca dura como moluscos e crustáceos. Alvo de projetos de conservação por sofrer com pesca incidental.",
    en: "A sea turtle with a robust head and strong jaws adapted to crushing hard-shelled prey such as mollusks and crustaceans. A focus of conservation projects because of bycatch mortality.",
  },
  "tartaruga-de-pente": {
    pt: "Tartaruga marinha de bico pontiagudo, especializada em se alimentar de esponjas em recifes de coral. Criticamente ameaçada, foi historicamente caçada pelo casco ('tartaruga-de-pente').",
    en: "A sea turtle with a pointed beak, specialized in feeding on sponges in coral reefs. Critically endangered, it was historically hunted for its shell ('tortoiseshell').",
  },
  tracaja: {
    pt: "Quelônio de água doce amazônico que desova em praias fluviais, com filhotes muito predados. Alvo de consumo e comércio ilegal de ovos, o que motiva programas de proteção de ninhos.",
    en: "An Amazonian freshwater turtle that nests on river beaches, with heavily predated hatchlings. A target of consumption and illegal egg trade, prompting nest-protection programs.",
  },
  "alma-de-gato": {
    pt: "Ave da família dos cucos, de cauda longa e voo baixo, comum em bordas de mata e áreas abertas. Alimenta-se de insetos grandes e pequenos vertebrados.",
    en: "A bird of the cuckoo family, with a long tail and low flight, common at forest edges and open areas. It feeds on large insects and small vertebrates.",
  },
  "cardeal-nordeste": {
    pt: "Ave canora de cabeça vermelha viva, típica da Caatinga. Muito visada pelo tráfico de aves canoras, sofre pressão de captura para gaiola.",
    en: "A songbird with a vivid red head, typical of the Caatinga. Heavily targeted by the songbird trade, it suffers capture pressure for the cage-bird market.",
  },
  harpia: {
    pt: "Uma das maiores e mais poderosas águias do mundo, predadora de topo do dossel amazônico que captura preguiças e macacos com garras enormes. Sensível ao desmatamento por exigir grandes áreas de floresta.",
    en: "One of the largest and most powerful eagles in the world, an apex predator of the Amazon canopy that seizes sloths and monkeys with enormous talons. Sensitive to deforestation because it requires large forest areas.",
  },
  "coruja-buraqueira": {
    pt: "Pequena coruja de hábitos diurnos que vive em tocas escavadas no solo em áreas abertas. Adaptou-se bem a ambientes antropizados, sendo comum em campos e periferias urbanas.",
    en: "A small, partly diurnal owl that lives in burrows dug in the ground in open areas. Well adapted to human-altered environments, it is common in fields and urban outskirts.",
  },
  poraque: {
    pt: "Peixe elétrico amazônico capaz de gerar descargas de várias centenas de volts por órgãos elétricos especializados, usadas para atordoar presas e se defender. Apesar do nome popular, não é uma enguia verdadeira.",
    en: "An Amazonian electric fish able to generate discharges of several hundred volts through specialized electric organs, used to stun prey and defend itself. Despite its common name, it is not a true eel.",
  },
  "porquinho-da-india": {
    pt: "Roedor sul-americano dócil, muito usado como pet e em pesquisa. Como os primatas, não sintetiza vitamina C e precisa recebê-la na dieta, sob risco de escorbuto.",
    en: "A docile South American rodent, widely used as a pet and in research. Like primates, it cannot synthesize vitamin C and must obtain it from the diet, at risk of scurvy.",
  },
  "gecko-leopardo": {
    pt: "Lagarto noturno terrestre do Sudoeste Asiático, um dos répteis mais populares na criação por ser dócil e de fácil manejo. Diferente de muitos geckos, possui pálpebras móveis e não escala superfícies lisas.",
    en: "A nocturnal, ground-dwelling lizard from Southwest Asia, one of the most popular reptiles in keeping for being docile and easy to handle. Unlike many geckos, it has movable eyelids and does not climb smooth surfaces.",
  },
  hedgehog: {
    pt: "Pequeno mamífero insetívoro africano coberto de espinhos, que se enrola como defesa. Popular como pet exótico, exige calor ambiental e dieta rica em proteína animal.",
    en: "A small African insectivorous mammal covered in spines that rolls into a ball for defense. Popular as an exotic pet, it needs environmental warmth and a diet rich in animal protein.",
  },
  lontra: {
    pt: "Mustelídeo semiaquático de hábitos solitários, exímio nadador que caça peixes e crustáceos em rios e lagos. Bom indicador da qualidade dos corpos d'água.",
    en: "A solitary semiaquatic mustelid and skilled swimmer that hunts fish and crustaceans in rivers and lakes. A good indicator of water-body quality.",
  },
  ariranha: {
    pt: "Maior mustelídeo do mundo, social e territorial, vive em grupos familiares barulhentos em rios amazônicos e do Pantanal. Sofreu forte declínio pela caça ao pelo e hoje é ameaçada.",
    en: "The largest mustelid in the world, social and territorial, living in noisy family groups along Amazon and Pantanal rivers. It suffered a steep decline from the fur trade and is now threatened.",
  },
  urutau: {
    pt: "Ave noturna de camuflagem extraordinária, que imita um toco de árvore ao repousar imóvel durante o dia. Captura insetos em voo, à maneira dos noitibós.",
    en: "A nocturnal bird with extraordinary camouflage that mimics a tree stump while resting motionless by day. It catches insects on the wing, like nightjars.",
  },
  "tucano-toco": {
    pt: "Maior tucano do mundo, de bico enorme e leve que ajuda na termorregulação e no alcance de frutos. Dispersor importante de sementes em áreas abertas e florestas.",
    en: "The largest toucan in the world, with a huge, lightweight bill that aids thermoregulation and reaching fruit. An important seed disperser in open areas and forests.",
  },
  "ararinha-azul": {
    pt: "Pequena arara azul da Caatinga que chegou a ser considerada extinta na natureza, sobrevivendo apenas em cativeiro. Alvo de um dos mais emblemáticos programas de reintrodução do Brasil.",
    en: "A small blue macaw of the Caatinga that was considered extinct in the wild, surviving only in captivity. The focus of one of Brazil's most emblematic reintroduction programs.",
  },
  "sagui-tufo-preto": {
    pt: "Pequeno primata do Cerrado e Caatinga, com tufos auriculares escuros, que goma árvores para se alimentar de exsudatos. Adaptável, ocupa até áreas urbanas, mas pode ameaçar espécies nativas onde é introduzido.",
    en: "A small primate of the Cerrado and Caatinga, with dark ear tufts, that gouges trees to feed on exudates. Adaptable, it even occupies urban areas, but can threaten native species where introduced.",
  },
  "mico-leao-dourado": {
    pt: "Primata de pelagem dourada endêmico da Mata Atlântica, símbolo da conservação brasileira. Recuperou parte de suas populações graças a reintroduções e corredores florestais.",
    en: "A golden-furred primate endemic to the Atlantic Forest, a symbol of Brazilian conservation. It has recovered part of its populations thanks to reintroductions and forest corridors.",
  },
  "cachorro-vinagre": {
    pt: "Canídeo silvestre de corpo baixo e alongado, que caça em grupo em florestas úmidas. Raro e pouco visto, tem hábitos semiaquáticos e é considerado vulnerável.",
    en: "A wild canid with a low, elongated body that hunts in packs in humid forests. Rare and seldom seen, it has semiaquatic habits and is considered vulnerable.",
  },
  "cachorro-do-mato": {
    pt: "Canídeo onívoro e adaptável, comum em bordas de mata e áreas rurais de boa parte da América do Sul. Frequentemente vítima de atropelamentos e envolvido na epidemiologia da raiva silvestre.",
    en: "An omnivorous, adaptable canid, common at forest edges and rural areas across much of South America. Frequently a roadkill victim and involved in the epidemiology of wild rabies.",
  },
  capivara: {
    pt: "O maior roedor do mundo, semiaquático e herbívoro, vive em grupos às margens de corpos d'água. Hospedeiro de carrapatos do gênero Amblyomma, tem papel na epidemiologia da febre maculosa.",
    en: "The largest rodent in the world, semiaquatic and herbivorous, living in groups along water bodies. A host of Amblyomma ticks, it plays a role in the epidemiology of Brazilian spotted fever.",
  },
  anta: {
    pt: "Maior mamífero terrestre nativo do Brasil, herbívoro de focinho preênsil e grande dispersor de sementes ('jardineira das florestas'). De reprodução lenta, é vulnerável à caça e à perda de habitat.",
    en: "The largest native land mammal in Brazil, a herbivore with a prehensile snout and a major seed disperser ('the forest's gardener'). Slow-breeding, it is vulnerable to hunting and habitat loss.",
  },
  "preguica-bentinho": {
    pt: "Mamífero arborícola de metabolismo lento e movimentos vagarosos, que se alimenta de folhas de digestão difícil. Sua pelagem abriga algas que auxiliam na camuflagem.",
    en: "An arboreal mammal with a slow metabolism and unhurried movements, feeding on leaves that are hard to digest. Its fur hosts algae that aid camouflage.",
  },
  quati: {
    pt: "Procionídeo onívoro e diurno, de focinho alongado e cauda anelada, que forrageia em grupo no chão da mata. Habituado a áreas turísticas, o que gera conflitos e riscos sanitários.",
    en: "An omnivorous, diurnal procyonid with an elongated snout and ringed tail that forages in groups on the forest floor. Habituated to tourist areas, which creates conflict and sanitary risks.",
  },
  jaguatirica: {
    pt: "Felino silvestre de porte médio e pelagem manchada, predador noturno versátil de pequenos vertebrados. Distribui-se amplamente, mas sofre com fragmentação de habitat e atropelamentos.",
    en: "A medium-sized spotted wild cat, a versatile nocturnal predator of small vertebrates. Widely distributed but affected by habitat fragmentation and roadkill.",
  },
  "onca-parda": {
    pt: "Segundo maior felino das Américas, de ampla distribuição e grande capacidade de adaptação a diferentes ambientes. Predador solitário e territorial, ocupa desde florestas até regiões montanhosas.",
    en: "The second largest cat of the Americas, with a wide distribution and great adaptability to different environments. A solitary, territorial predator, it ranges from forests to mountainous regions.",
  },
  "macaco-prego": {
    pt: "Primata robusto e de grande inteligência, conhecido pelo uso de ferramentas, como pedras para quebrar cocos. Onívoro e adaptável, participa da epidemiologia da febre amarela silvestre como sentinela.",
    en: "A robust, highly intelligent primate known for tool use, such as stones to crack nuts. Omnivorous and adaptable, it acts as a sentinel in the epidemiology of sylvatic yellow fever.",
  },
  muriqui: {
    pt: "O maior primata das Américas, endêmico da Mata Atlântica, folívoro e de sociedade notavelmente pacífica e igualitária. Criticamente ameaçado pela destruição de seu habitat.",
    en: "The largest primate of the Americas, endemic to the Atlantic Forest, folivorous and with a remarkably peaceful, egalitarian society. Critically endangered by habitat destruction.",
  },
  "tatu-bola": {
    pt: "Único tatu capaz de se enrolar completamente em uma bola fechada como defesa. Endêmico da Caatinga e do Cerrado, foi mascote de eventos de conservação e é classificado como vulnerável.",
    en: "The only armadillo able to roll completely into a closed ball for defense. Endemic to the Caatinga and Cerrado, it was a conservation mascot and is classified as vulnerable.",
  },
  "cervo-do-pantanal": {
    pt: "Maior cervídeo da América do Sul, associado a áreas alagadas, com cascos largos adaptados ao terreno encharcado. Ameaçado por drenagem de banhados, hidrelétricas e caça.",
    en: "The largest deer of South America, associated with wetlands, with wide hooves adapted to waterlogged ground. Threatened by wetland drainage, dams and hunting.",
  },
  "peixe-boi-amazonico": {
    pt: "Mamífero aquático herbívoro (sirênio) exclusivo da bacia amazônica, o menor dos peixes-bois. Historicamente caçado pela carne e pela banha, tem reprodução lenta e é vulnerável.",
    en: "An exclusively Amazonian herbivorous aquatic mammal (a sirenian), the smallest of the manatees. Historically hunted for meat and fat, it breeds slowly and is vulnerable.",
  },
  "baleia-jubarte": {
    pt: "Grande baleia de barbatanas conhecida pelos cantos complexos e pelos saltos, que se reproduz no litoral brasileiro (Banco dos Abrolhos) no inverno. Recuperou-se após a moratória da caça comercial.",
    en: "A large baleen whale known for its complex songs and breaching, which breeds off the Brazilian coast (Abrolhos Bank) in winter. It has recovered following the moratorium on commercial whaling.",
  },
  "jacare-acu": {
    pt: "Maior predador dos rios amazônicos, crocodiliano que pode ultrapassar quatro metros. Controla populações de presas e teve populações recuperadas após intensa caça pelo couro.",
    en: "The top predator of Amazonian rivers, a crocodilian that can exceed four meters. It controls prey populations and has recovered after intense hunting for its hide.",
  },
  "arara-caninde": {
    pt: "Grande arara de plumagem azul e amarela, ampla distribuição e forte apelo no comércio ilegal de aves. Alimenta-se de frutos e sementes e nidifica em ocos de palmeiras.",
    en: "A large macaw with blue-and-yellow plumage, wide distribution and strong appeal in the illegal bird trade. It feeds on fruit and seeds and nests in palm hollows.",
  },
  tuiuiu: {
    pt: "Grande cegonha símbolo do Pantanal, de pescoço com colar vermelho, que forrageia peixes e outros animais em áreas alagadas. Constrói ninhos volumosos reutilizados por vários anos.",
    en: "A large stork, a symbol of the Pantanal, with a red-collared neck, that forages for fish and other animals in wetlands. It builds bulky nests reused over many years.",
  },
  ema: {
    pt: "Maior ave das Américas, corredora não voadora dos campos e cerrados sul-americanos. Os machos incubam os ovos e cuidam dos filhotes; alimenta-se de vegetais e pequenos animais.",
    en: "The largest bird of the Americas, a flightless runner of South American grasslands and cerrados. Males incubate the eggs and rear the chicks; it feeds on plants and small animals.",
  },
  "piranha-vermelha": {
    pt: "Peixe de água doce de dentes cortantes e hábito gregário, mais oportunista e necrófago do que a fama sugere. Tem papel ecológico na ciclagem de matéria orgânica nos rios.",
    en: "A freshwater fish with cutting teeth and gregarious habits, more opportunistic and scavenging than its reputation suggests. It plays an ecological role in cycling organic matter in rivers.",
  },
  furao: {
    pt: "Forma domesticada do turão europeu, mustelídeo curioso e brincalhão popular como pet. Carnívoro estrito de intestino curto, exige dieta rica em proteína e é suscetível à influenza humana.",
    en: "The domesticated form of the European polecat, a curious, playful mustelid popular as a pet. A strict carnivore with a short gut, it needs a high-protein diet and is susceptible to human influenza.",
  },
  chinchila: {
    pt: "Roedor sul-americano de pelagem densíssima, originário dos Andes, criado como pet e historicamente pela pele. Necessita de ambiente fresco e banhos de areia, pois não tolera calor nem umidade.",
    en: "A South American rodent with extremely dense fur, native to the Andes, kept as a pet and historically for its pelt. It needs a cool environment and dust baths, as it tolerates neither heat nor humidity.",
  },
  "dragao-barbudo": {
    pt: "Lagarto australiano dócil e diurno, um dos répteis de estimação mais populares, reconhecido pela 'barba' de espinhos que infla em ameaça. Onívoro, requer radiação UVB e gradiente térmico no terrário.",
    en: "A docile, diurnal Australian lizard, one of the most popular pet reptiles, recognized by its spiny 'beard' that puffs up in threat. Omnivorous, it requires UVB radiation and a thermal gradient in its terrarium.",
  },
  "piton-bola": {
    pt: "Serpente constritora africana de temperamento dócil que se enrola em bola quando ameaçada, muito criada como pet. Longeva e de alimentação especializada em pequenos roedores.",
    en: "A docile African constrictor snake that curls into a ball when threatened, widely kept as a pet. Long-lived and specialized in feeding on small rodents.",
  },
  "periquito-australiano": {
    pt: "Pequeno psitacídeo australiano, uma das aves de companhia mais comuns do mundo, sociável e capaz de imitar sons. Pode transmitir a clamidiose (psitacose) ao ser humano.",
    en: "A small Australian parrot, one of the most common companion birds in the world, sociable and able to mimic sounds. It can transmit chlamydiosis (psittacosis) to humans.",
  },
  kinguio: {
    pt: "Peixe de água doce domesticado da carpa, um dos primeiros peixes ornamentais da história, com muitas variedades de cor e forma. Longevo, exige boa filtragem por produzir bastante resíduo.",
    en: "A domesticated freshwater fish derived from the carp, one of the first ornamental fish in history, with many color and shape varieties. Long-lived, it needs good filtration because it produces a lot of waste.",
  },
  axolote: {
    pt: "Anfíbio neotênico do México que mantém as brânquias externas e a forma larval por toda a vida, sem sofrer metamorfose. Notável pela capacidade de regenerar membros e órgãos; criticamente ameaçado na natureza.",
    en: "A neotenic amphibian from Mexico that keeps its external gills and larval form for life, without metamorphosing. Notable for its ability to regenerate limbs and organs; critically endangered in the wild.",
  },
  tarantula: {
    pt: "Aranha caranguejeira de grande porte e temperamento geralmente dócil, popular na criação de invertebrados. Defende-se lançando pelos urticantes e possui veneno de baixa relevância médica.",
    en: "A large, generally docile tarantula, popular in invertebrate keeping. It defends itself by flicking urticating hairs and has venom of low medical significance.",
  },
};

export const CASO_DESCRICOES: Record<string, Descricao> = {
  raiva: {
    pt: "Encefalite viral aguda e fatal causada por um Lyssavirus, transmitida pela saliva de animais infectados, geralmente por mordedura. A forma furiosa cursa com excitação, agressividade, hidrofobia e sialorreia, evoluindo para paralisia e morte. É zoonose de notificação obrigatória; a prevenção é feita por vacinação e profilaxia pós-exposição.",
    en: "An acute, fatal viral encephalitis caused by a Lyssavirus, transmitted through the saliva of infected animals, usually by biting. The furious form presents with excitation, aggression, hydrophobia and hypersalivation, progressing to paralysis and death. A notifiable zoonosis; prevention relies on vaccination and post-exposure prophylaxis.",
  },
  cinomose: {
    pt: "Doença viral sistêmica de cães causada por um Morbillivirus, com sinais respiratórios, gastrointestinais e, tardiamente, neurológicos (mioclonias, convulsões). A hiperqueratose de coxins e focinho é sugestiva. Altamente contagiosa e de prognóstico reservado na fase neurológica; prevenível por vacinação.",
    en: "A systemic viral disease of dogs caused by a Morbillivirus, with respiratory, gastrointestinal and, later, neurologic signs (myoclonus, seizures). Footpad and nasal hyperkeratosis is suggestive. Highly contagious and with a guarded prognosis in the neurologic phase; preventable by vaccination.",
  },
  parvovirose: {
    pt: "Gastroenterite viral grave de filhotes causada pelo parvovírus canino, que ataca o epitélio intestinal e a medula óssea. Cursa com vômito, diarreia hemorrágica de odor característico, desidratação intensa e leucopenia. Exige suporte agressivo; a vacinação é a principal medida preventiva.",
    en: "A severe viral gastroenteritis of puppies caused by canine parvovirus, which attacks the intestinal epithelium and bone marrow. It presents with vomiting, foul-smelling hemorrhagic diarrhea, severe dehydration and leukopenia. It requires aggressive supportive care; vaccination is the main preventive measure.",
  },
  leptospirose: {
    pt: "Zoonose bacteriana causada por espiroquetas do gênero Leptospira, transmitida pela urina de animais infectados (sobretudo roedores) e por água contaminada. Provoca lesão hepática e renal aguda, com febre, icterícia e oligúria. Prevenção envolve controle de roedores, saneamento e vacinação.",
    en: "A bacterial zoonosis caused by spirochetes of the genus Leptospira, transmitted through the urine of infected animals (especially rodents) and contaminated water. It causes acute liver and kidney injury, with fever, jaundice and oliguria. Prevention involves rodent control, sanitation and vaccination.",
  },
  babesiose: {
    pt: "Hemoparasitose transmitida por carrapatos, em que protozoários do gênero Babesia parasitam e destroem as hemácias. Resulta em febre, anemia hemolítica, icterícia e hemoglobinúria. O diagnóstico é confirmado no esfregaço sanguíneo; o controle de carrapatos é essencial na prevenção.",
    en: "A tick-borne hemoparasitosis in which protozoa of the genus Babesia parasitize and destroy red blood cells. It results in fever, hemolytic anemia, jaundice and hemoglobinuria. Diagnosis is confirmed on the blood smear; tick control is essential for prevention.",
  },
  leishmaniose: {
    pt: "Doença crônica causada pelo protozoário Leishmania infantum, transmitida pela picada do flebótomo (mosquito-palha). Na forma visceral canina, cursa com emagrecimento, lesões de pele, onicogrifose e comprometimento de órgãos internos. É zoonose grave, com estratégias de controle do vetor e do reservatório.",
    en: "A chronic disease caused by the protozoan Leishmania infantum, transmitted by the bite of the sandfly. In the canine visceral form it presents with weight loss, skin lesions, onychogryphosis and internal organ involvement. It is a serious zoonosis, managed through vector and reservoir control.",
  },
  giardiase: {
    pt: "Enteropatia causada pelo protozoário flagelado Giardia duodenalis, que adere à mucosa do intestino delgado e prejudica a absorção. Provoca diarreia crônica ou intermitente, com fezes pastosas, gordurosas e fétidas. Transmite-se por cistos em água e alimentos contaminados; tem potencial zoonótico.",
    en: "An enteropathy caused by the flagellated protozoan Giardia duodenalis, which adheres to the small-intestinal mucosa and impairs absorption. It causes chronic or intermittent diarrhea, with soft, greasy, foul-smelling stools. Transmitted by cysts in contaminated water and food, with zoonotic potential.",
  },
  esporotricose: {
    pt: "Micose subcutânea causada por fungos do complexo Sporothrix, de grande relevância em gatos, que atuam como importante fonte de transmissão zoonótica. Cursa com nódulos e úlceras cutâneas que progridem pelos vasos linfáticos, podendo disseminar. O tratamento é prolongado, com antifúngicos sistêmicos.",
    en: "A subcutaneous mycosis caused by fungi of the Sporothrix complex, highly relevant in cats, which act as an important source of zoonotic transmission. It presents with skin nodules and ulcers that progress along lymphatic vessels and may disseminate. Treatment is prolonged, with systemic antifungals.",
  },
  panleucopenia: {
    pt: "Doença viral altamente contagiosa de felinos causada por um parvovírus, com tropismo por tecidos de rápida divisão. Cursa com febre, vômito, diarreia e queda acentuada dos leucócitos (panleucopenia). Grave em filhotes; prevenível por vacinação.",
    en: "A highly contagious viral disease of cats caused by a parvovirus, with tropism for rapidly dividing tissues. It presents with fever, vomiting, diarrhea and a marked drop in white blood cells (panleukopenia). Severe in kittens; preventable by vaccination.",
  },
  rinotraqueite: {
    pt: "Componente do complexo respiratório felino causado pelo herpesvírus, que também acomete os olhos. Cursa com espirros, secreção nasal e ocular, conjuntivite e úlceras de córnea dendríticas. O vírus estabelece latência, com recidivas em situações de estresse.",
    en: "A component of the feline respiratory complex caused by herpesvirus, which also affects the eyes. It presents with sneezing, nasal and ocular discharge, conjunctivitis and dendritic corneal ulcers. The virus establishes latency, with recurrences under stress.",
  },
  "mastite-bovina": {
    pt: "Inflamação da glândula mamária, geralmente de origem bacteriana, e a doença de maior impacto econômico na pecuária leiteira. Pode ser clínica (úbere quente, dolorido e leite alterado) ou subclínica. O controle baseia-se em higiene de ordenha, terapia de vaca seca e descarte de animais crônicos.",
    en: "Inflammation of the mammary gland, usually of bacterial origin, and the disease of greatest economic impact in dairy farming. It may be clinical (a hot, painful udder and abnormal milk) or subclinical. Control is based on milking hygiene, dry-cow therapy and culling of chronic animals.",
  },
  tetano: {
    pt: "Intoxicação causada pela tetanospasmina, neurotoxina de Clostridium tetani, que germina em ferimentos profundos e anaeróbios. A toxina bloqueia a inibição neuronal, causando rigidez, trismo e espasmos desencadeados por estímulos. Equinos são muito sensíveis; a prevenção se faz por vacinação (toxoide).",
    en: "A poisoning caused by tetanospasmin, the neurotoxin of Clostridium tetani, which germinates in deep, anaerobic wounds. The toxin blocks neuronal inhibition, causing rigidity, trismus and stimulus-triggered spasms. Horses are highly sensitive; prevention is by vaccination (toxoid).",
  },
  pif: {
    pt: "Doença imunomediada dos gatos desencadeada pela mutação do coronavírus felino entérico, geralmente em animais jovens. Na forma efusiva ('úmida'), há acúmulo de líquido rico em proteína em cavidades; na forma seca, predominam granulomas. O diagnóstico é desafiador e integra clínica, líquido e testes laboratoriais.",
    en: "An immune-mediated disease of cats triggered by mutation of the enteric feline coronavirus, usually in young animals. In the effusive ('wet') form, protein-rich fluid accumulates in body cavities; in the dry form, granulomas predominate. Diagnosis is challenging and integrates clinical signs, fluid analysis and laboratory tests.",
  },
  "hemoplasmose-felina": {
    pt: "Anemia infecciosa causada por micoplasmas hemotrópicos (hemoplasmas) que se aderem à superfície das hemácias e levam à sua destruição. Cursa com anemia hemolítica, febre oscilante e icterícia. O diagnóstico apoia-se em PCR e no esfregaço sanguíneo.",
    en: "An infectious anemia caused by hemotropic mycoplasmas (hemoplasmas) that attach to the surface of red cells and lead to their destruction. It presents with hemolytic anemia, fluctuating fever and jaundice. Diagnosis relies on PCR and the blood smear.",
  },
  erliquiose: {
    pt: "Rickettsiose transmitida pelo carrapato-marrom-do-cão (Rhipicephalus sanguineus), em que Ehrlichia canis infecta os monócitos. A fase aguda cursa com febre e apatia; a crônica, com pancitopenia, sangramentos (epistaxe) e petéquias. Faz parte da chamada 'doença do carrapato'.",
    en: "A rickettsiosis transmitted by the brown dog tick (Rhipicephalus sanguineus), in which Ehrlichia canis infects monocytes. The acute phase presents with fever and lethargy; the chronic phase, with pancytopenia, bleeding (epistaxis) and petechiae. It is part of the so-called 'tick disease'.",
  },
  "febre-aftosa": {
    pt: "Doença viral extremamente contagiosa de animais biungulados (bovinos, suínos, ovinos), causada por um Aphthovirus. Provoca febre e vesículas na boca, tetos e espaço interdigital, com salivação e claudicação. De enorme impacto no comércio internacional, é de notificação obrigatória e controle oficial.",
    en: "An extremely contagious viral disease of cloven-hoofed animals (cattle, pigs, sheep) caused by an Aphthovirus. It causes fever and vesicles in the mouth, teats and interdigital space, with drooling and lameness. Of enormous impact on international trade, it is notifiable and under official control.",
  },
  "raiva-paralitica": {
    pt: "Forma paralítica da raiva em herbívoros, transmitida principalmente pela mordedura do morcego-vampiro. Cursa com incoordenação, paralisia dos posteriores, sialorreia e decúbito, sem a agressividade da forma furiosa. Tem grande impacto na pecuária; o controle inclui vacinação do rebanho e manejo de morcegos hematófagos.",
    en: "The paralytic form of rabies in herbivores, transmitted mainly by the bite of the vampire bat. It presents with incoordination, hindlimb paralysis, hypersalivation and recumbency, without the aggression of the furious form. It has major impact on livestock; control includes herd vaccination and management of vampire bats.",
  },
  "tristeza-parasitaria": {
    pt: "Complexo de doenças transmitidas por carrapatos que reúne a babesiose (Babesia bovis/bigemina) e a anaplasmose (Anaplasma marginale). Cursa com febre, anemia, icterícia e, na babesiose, hemoglobinúria ('urina cor de vinho'). É causa importante de perdas na bovinocultura tropical.",
    en: "A tick-borne disease complex combining babesiosis (Babesia bovis/bigemina) and anaplasmosis (Anaplasma marginale). It presents with fever, anemia, jaundice and, in babesiosis, hemoglobinuria ('wine-colored urine'). It is an important cause of losses in tropical cattle farming.",
  },
  botulismo: {
    pt: "Intoxicação causada pela toxina botulínica de Clostridium botulinum, potente bloqueadora da liberação de acetilcolina na junção neuromuscular. Provoca paralisia flácida progressiva, disfagia e morte por falência respiratória. Em bovinos, associa-se à osteofagia por carência de fósforo; previne-se com vacinação e suplementação mineral.",
    en: "A poisoning caused by the botulinum toxin of Clostridium botulinum, a potent blocker of acetylcholine release at the neuromuscular junction. It causes progressive flaccid paralysis, dysphagia and death from respiratory failure. In cattle it is linked to bone-chewing from phosphorus deficiency; prevented by vaccination and mineral supplementation.",
  },
  pitiose: {
    pt: "Infecção causada pelo oomiceto Pythium insidiosum, adquirida em áreas alagadas, mais comum em equinos. Forma lesões cutâneas de crescimento rápido, com granulação exuberante e massas necróticas ('kunkers'). O tratamento é difícil, combinando cirurgia, antifúngicos e imunoterapia.",
    en: "An infection caused by the oomycete Pythium insidiosum, acquired in flooded areas, most common in horses. It forms rapidly growing skin lesions with exuberant granulation and necrotic masses ('kunkers'). Treatment is difficult, combining surgery, antifungals and immunotherapy.",
  },
  mormo: {
    pt: "Doença bacteriana grave dos equídeos causada por Burkholderia mallei, com formas nasal, pulmonar e cutânea (farcino). Cursa com secreção nasal, úlceras e linfangite nodular. É zoonose de notificação obrigatória; no Brasil, o controle oficial prevê eutanásia dos animais positivos.",
    en: "A serious bacterial disease of equids caused by Burkholderia mallei, with nasal, pulmonary and cutaneous (farcy) forms. It presents with nasal discharge, ulcers and nodular lymphangitis. A notifiable zoonosis; in Brazil, official control mandates euthanasia of positive animals.",
  },
  "anemia-infecciosa-equina": {
    pt: "Doença viral persistente dos equídeos (a 'febre do pantanal'), causada por um lentivírus e transmitida por insetos hematófagos, agulhas e sangue. Cursa com febre recorrente, anemia, emagrecimento e edema. Não há cura nem vacina; o controle baseia-se no teste de Coggins e no isolamento ou eutanásia dos positivos.",
    en: "A persistent viral disease of equids ('swamp fever'), caused by a lentivirus and transmitted by biting insects, needles and blood. It presents with recurrent fever, anemia, weight loss and edema. There is no cure or vaccine; control is based on the Coggins test and isolation or euthanasia of positive animals.",
  },
};
