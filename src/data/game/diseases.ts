// -----------------------------------------------------------------------------
// Desafio Clínico do "Bicho do Dia".
//
// Jogo de DIAGNÓSTICO PROGRESSIVO: mostra o hospedeiro + um primeiro dado clínico
// e, a cada chute errado, revela mais um sinal — redigidos como RELATOS DE CLÍNICA
// (anamnese + exame físico + achados laboratoriais), do mais inespecífico ao
// (quase) patognomônico.
//
// Nomes das doenças: propositalmente enxutos, evitando qualificadores de espécie
// ("felina", "equina", "bovina"…) que tornariam o jogo previsível — o hospedeiro
// já aparece na ficha do paciente. O agente etiológico só é revelado ao acertar.
//
// Curadoria: quadros clínicos baseados em apresentações clássicas da literatura
// veterinária, mas REVISAR antes de expandir. Só entradas com `revisado: true`
// entram no sorteio.
// -----------------------------------------------------------------------------

export interface Symptom {
  pt: string;
  en: string;
}

export interface Disease {
  id: string;
  nomePt: string;
  nomeEn: string;
  /** Agente etiológico (nome científico ou grupo), revelado só ao acertar. */
  agente: string;
  /** Espécie/grupo hospedeiro afetado, mostrado desde o início. */
  hospedeiroNome: string;
  hospedeiroEmoji: string;
  /** Relatos clínicos ordenados do mais inespecífico ao mais característico. */
  sintomas: Symptom[];
  revisado: boolean;
}

export const DISEASES: Disease[] = [
  {
    id: "raiva",
    nomePt: "Raiva furiosa",
    nomeEn: "Furious rabies",
    agente: "Lyssavirus (Rhabdoviridae)",
    hospedeiroNome: "Cão",
    hospedeiroEmoji: "🐕",
    revisado: true,
    sintomas: [
      { pt: "Na anamnese, o tutor relata que o cão, antes dócil, tornou-se irritadiço e febril nos últimos dias.", en: "On history, the owner reports that the previously docile dog has become irritable and febrile over the past few days." },
      { pt: "Ao exame, observa-se salivação profusa, com saliva espumosa escorrendo pela comissura labial.", en: "On examination, there is profuse salivation, with foamy saliva dripping from the corner of the mouth." },
      { pt: "O tutor descreve recusa de água e engasgos, com evidente dificuldade de deglutição.", en: "The owner describes refusal of water and gagging, with clear difficulty swallowing." },
      { pt: "Notam-se episódios de agressividade e hiper-reatividade a estímulos, alternados com prostração.", en: "Episodes of aggression and hyper-reactivity to stimuli are seen, alternating with prostration." },
      { pt: "Instala-se paralisia progressiva; o quadro evolui de forma invariavelmente fatal em poucos dias.", en: "Progressive paralysis sets in; the course is invariably fatal within a few days." },
    ],
  },
  {
    id: "cinomose",
    nomePt: "Cinomose",
    nomeEn: "Distemper",
    agente: "Morbillivirus (vírus da cinomose)",
    hospedeiroNome: "Cão",
    hospedeiroEmoji: "🐕",
    revisado: true,
    sintomas: [
      { pt: "O tutor relata febre, apatia e perda de apetite em um cão jovem não vacinado.", en: "The owner reports fever, lethargy and loss of appetite in a young, unvaccinated dog." },
      { pt: "Ao exame, há secreção nasal e ocular mucopurulenta, aderida às pálpebras.", en: "On examination, there is mucopurulent nasal and ocular discharge crusted on the eyelids." },
      { pt: "Observa-se tosse produtiva e aumento do esforço respiratório.", en: "A productive cough and increased respiratory effort are noted." },
      { pt: "À inspeção dos coxins plantares, nota-se espessamento e ressecamento (hiperqueratose, 'hard pad').", en: "Inspection of the footpads reveals thickening and drying (hyperkeratosis, 'hard pad')." },
      { pt: "Na fase neurológica, surgem mioclonias rítmicas e crises convulsivas.", en: "In the neurologic phase, rhythmic myoclonus and seizures appear." },
    ],
  },
  {
    id: "parvovirose",
    nomePt: "Parvovirose",
    nomeEn: "Parvovirus enteritis",
    agente: "Parvovírus canino tipo 2 (CPV-2)",
    hospedeiroNome: "Cão (filhote)",
    hospedeiroEmoji: "🐕",
    revisado: true,
    sintomas: [
      { pt: "O tutor relata que o filhote, recém-adquirido, ficou subitamente prostrado e parou de comer.", en: "The owner reports that the recently acquired puppy became suddenly prostrate and stopped eating." },
      { pt: "Há vômitos repetidos ao longo do dia, sem alívio.", en: "There is repeated vomiting throughout the day, without relief." },
      { pt: "Observa-se diarreia líquida e sanguinolenta, de odor fétido característico.", en: "Watery, bloody diarrhea with a characteristically foul odor is seen." },
      { pt: "Ao exame, o animal está intensamente desidratado, com mucosas secas e pulso fraco.", en: "On examination, the animal is severely dehydrated, with dry mucous membranes and a weak pulse." },
      { pt: "O hemograma revela leucopenia acentuada, com queda de neutrófilos e linfócitos.", en: "The blood count shows marked leukopenia, with a drop in neutrophils and lymphocytes." },
    ],
  },
  {
    id: "leptospirose",
    nomePt: "Leptospirose",
    nomeEn: "Leptospirosis",
    agente: "Leptospira interrogans",
    hospedeiroNome: "Cão",
    hospedeiroEmoji: "🐕",
    revisado: true,
    sintomas: [
      { pt: "O tutor relata febre, prostração e dor à manipulação (mialgia) há alguns dias.", en: "The owner reports fever, prostration and pain on handling (myalgia) for a few days." },
      { pt: "Ao exame, o animal apresenta-se desidratado e relutante em se mover.", en: "On examination, the animal is dehydrated and reluctant to move." },
      { pt: "Nota-se icterícia, com mucosas e esclera amareladas.", en: "Jaundice is noted, with yellowing of the mucous membranes and sclera." },
      { pt: "A urina está escura e o volume urinário reduzido (oligúria), sugerindo lesão renal aguda.", en: "The urine is dark and urine output is reduced (oliguria), suggesting acute kidney injury." },
      { pt: "Na anamnese ambiental, há histórico de contato com água de enchente ou urina de roedores.", en: "Environmental history reveals contact with flood water or rodent urine." },
    ],
  },
  {
    id: "babesiose",
    nomePt: "Babesiose",
    nomeEn: "Babesiosis",
    agente: "Babesia canis (transmitida por carrapato)",
    hospedeiroNome: "Cão",
    hospedeiroEmoji: "🐕",
    revisado: true,
    sintomas: [
      { pt: "O tutor relata febre e apatia progressiva após passeios em área com carrapatos.", en: "The owner reports fever and progressive lethargy after walks in a tick-infested area." },
      { pt: "Ao exame, as mucosas estão pálidas, compatíveis com anemia.", en: "On examination, the mucous membranes are pale, consistent with anemia." },
      { pt: "O animal recusa alimento e mostra-se prostrado.", en: "The animal refuses food and appears prostrate." },
      { pt: "A urina apresenta coloração alaranjada a escura (hemoglobinúria).", en: "The urine is orange to dark in color (hemoglobinuria)." },
      { pt: "Observa-se icterícia e, no esfregaço sanguíneo, formas intraeritrocitárias em pera.", en: "Jaundice is seen, and the blood smear shows pear-shaped intraerythrocytic forms." },
    ],
  },
  {
    id: "leishmaniose",
    nomePt: "Leishmaniose visceral",
    nomeEn: "Visceral leishmaniasis",
    agente: "Leishmania infantum (transmitida por flebótomo)",
    hospedeiroNome: "Cão",
    hospedeiroEmoji: "🐕",
    revisado: true,
    sintomas: [
      { pt: "O tutor relata emagrecimento progressivo apesar de o apetite estar preservado.", en: "The owner reports progressive weight loss despite a preserved appetite." },
      { pt: "Observam-se lesões cutâneas com descamação, sobretudo ao redor dos olhos e orelhas.", en: "Scaling skin lesions are seen, especially around the eyes and ears." },
      { pt: "Há alopecia periocular, conferindo aspecto de 'óculos'.", en: "There is periocular alopecia, giving a 'spectacles' appearance." },
      { pt: "As unhas mostram crescimento exagerado e curvo (onicogrifose).", en: "The nails show excessive, curved overgrowth (onychogryphosis)." },
      { pt: "À palpação, detectam-se linfonodos aumentados e esplenomegalia; região endêmica de flebótomos.", en: "On palpation, enlarged lymph nodes and splenomegaly are found; sandfly-endemic region." },
    ],
  },
  {
    id: "giardiase",
    nomePt: "Giardíase",
    nomeEn: "Giardiasis",
    agente: "Giardia duodenalis",
    hospedeiroNome: "Cão",
    hospedeiroEmoji: "🐕",
    revisado: true,
    sintomas: [
      { pt: "O tutor relata diarreia que vai e volta há semanas, sem febre.", en: "The owner reports diarrhea that comes and goes for weeks, without fever." },
      { pt: "As fezes são amolecidas, claras e recobertas de muco.", en: "The stools are soft, pale and coated with mucus." },
      { pt: "Há odor particularmente fétido e aspecto gorduroso das fezes (esteatorreia).", en: "The stools have a particularly foul odor and a greasy appearance (steatorrhea)." },
      { pt: "Apesar do apetite normal, o animal perde peso, sugerindo má absorção.", en: "Despite a normal appetite, the animal loses weight, suggesting malabsorption." },
      { pt: "O exame parasitológico de fezes revela cistos e trofozoítos característicos.", en: "Fecal parasitology reveals characteristic cysts and trophozoites." },
    ],
  },
  {
    id: "esporotricose",
    nomePt: "Esporotricose",
    nomeEn: "Sporotrichosis",
    agente: "Sporothrix brasiliensis",
    hospedeiroNome: "Gato",
    hospedeiroEmoji: "🐈",
    revisado: true,
    sintomas: [
      { pt: "O tutor relata o surgimento de nódulos na pele que não regridem.", en: "The owner reports the appearance of skin nodules that do not regress." },
      { pt: "Alguns nódulos ulceram, formando feridas de difícil cicatrização.", en: "Some nodules ulcerate, forming wounds that heal poorly." },
      { pt: "As lesões concentram-se no focinho e nos membros, com secreção.", en: "The lesions cluster on the muzzle and limbs, with discharge." },
      { pt: "Observa-se progressão em 'rosário', acompanhando os vasos linfáticos.", en: "A 'beaded' progression is seen, following the lymphatic vessels." },
      { pt: "Há espirros e secreção nasal na forma respiratória; trata-se de zoonose de contato.", en: "Sneezing and nasal discharge occur in the respiratory form; it is a contact zoonosis." },
    ],
  },
  {
    id: "panleucopenia",
    nomePt: "Panleucopenia",
    nomeEn: "Panleukopenia",
    agente: "Parvovírus felino (FPV)",
    hospedeiroNome: "Gato",
    hospedeiroEmoji: "🐈",
    revisado: true,
    sintomas: [
      { pt: "O tutor relata febre e forte apatia em um animal jovem não vacinado.", en: "The owner reports fever and profound lethargy in a young, unvaccinated animal." },
      { pt: "O animal recusa completamente o alimento (anorexia).", en: "The animal completely refuses food (anorexia)." },
      { pt: "Há episódios de vômito.", en: "There are episodes of vomiting." },
      { pt: "Observa-se diarreia, por vezes sanguinolenta.", en: "Diarrhea is seen, at times bloody." },
      { pt: "O hemograma mostra queda acentuada de todas as linhagens leucocitárias (leucopenia grave).", en: "The blood count shows a marked drop in all white-cell lines (severe leukopenia)." },
    ],
  },
  {
    id: "rinotraqueite",
    nomePt: "Rinotraqueíte viral",
    nomeEn: "Viral rhinotracheitis",
    agente: "Herpesvírus felino tipo 1 (FHV-1)",
    hospedeiroNome: "Gato",
    hospedeiroEmoji: "🐈",
    revisado: true,
    sintomas: [
      { pt: "O tutor relata crises frequentes de espirros.", en: "The owner reports frequent bouts of sneezing." },
      { pt: "Há secreção nasal e ocular abundante.", en: "There is abundant nasal and ocular discharge." },
      { pt: "Ao exame oftálmico, observa-se conjuntivite com hiperemia.", en: "On ophthalmic examination, conjunctivitis with hyperemia is seen." },
      { pt: "Detectam-se úlceras de córnea com padrão dendrítico à fluoresceína.", en: "Corneal ulcers with a dendritic pattern are detected on fluorescein staining." },
      { pt: "O animal está anoréxico, em parte por congestão nasal que suprime o olfato.", en: "The animal is anorexic, partly due to nasal congestion that blunts smell." },
    ],
  },
  {
    id: "mastite-bovina",
    nomePt: "Mastite",
    nomeEn: "Mastitis",
    agente: "Staphylococcus / Streptococcus spp.",
    hospedeiroNome: "Vaca",
    hospedeiroEmoji: "🐄",
    revisado: true,
    sintomas: [
      { pt: "O produtor relata queda súbita na produção de leite do animal.", en: "The farmer reports a sudden drop in the animal's milk production." },
      { pt: "À palpação, o úbere está edemaciado, quente e doloroso.", en: "On palpation, the udder is swollen, hot and painful." },
      { pt: "O leite sai com grumos e aspecto alterado (teste da caneca telada positivo).", en: "The milk shows clots and an abnormal appearance (positive strip-cup test)." },
      { pt: "Nos casos agudos, a vaca apresenta febre e apatia.", en: "In acute cases, the cow shows fever and lethargy." },
      { pt: "Em quadros graves, o quarto mamário torna-se endurecido e cianótico (gangrenoso).", en: "In severe cases, the affected quarter becomes hardened and cyanotic (gangrenous)." },
    ],
  },
  {
    id: "tetano",
    nomePt: "Tétano",
    nomeEn: "Tetanus",
    agente: "Clostridium tetani",
    hospedeiroNome: "Equino",
    hospedeiroEmoji: "🐎",
    revisado: true,
    sintomas: [
      { pt: "O tratador relata rigidez muscular e marcha endurecida.", en: "The handler reports muscle stiffness and a rigid gait." },
      { pt: "O animal tem dificuldade de apreender e mastigar o alimento.", en: "The animal has difficulty grasping and chewing food." },
      { pt: "Observa-se prolapso da terceira pálpebra ao toque na face.", en: "Prolapse of the third eyelid is seen when the face is touched." },
      { pt: "Há trismo e expressão de 'riso sardônico', com orelhas eretas.", en: "There is trismus and a 'risus sardonicus' expression, with erect ears." },
      { pt: "Estímulos sonoros ou táteis desencadeiam espasmos generalizados e opistótono.", en: "Sound or touch stimuli trigger generalized spasms and opisthotonus." },
    ],
  },
  {
    id: "pif",
    nomePt: "Peritonite infecciosa",
    nomeEn: "Infectious peritonitis",
    agente: "Coronavírus felino (FCoV mutante)",
    hospedeiroNome: "Gato (jovem)",
    hospedeiroEmoji: "🐈",
    revisado: true,
    sintomas: [
      { pt: "O tutor relata febre que aparece e some e não responde a antibióticos.", en: "The owner reports a fever that comes and goes and does not respond to antibiotics." },
      { pt: "Há apatia, perda de apetite e emagrecimento progressivo.", en: "There is lethargy, loss of appetite and progressive weight loss." },
      { pt: "O abdome apresenta-se distendido, com onda de líquido à percussão (efusão).", en: "The abdomen is distended, with a fluid wave on percussion (effusion)." },
      { pt: "Observa-se icterícia.", en: "Jaundice is observed." },
      { pt: "A abdominocentese revela líquido amarelo-citrino, viscoso e rico em proteína; relação albumina:globulina baixa.", en: "Abdominocentesis reveals a straw-colored, viscous, protein-rich fluid; low albumin:globulin ratio." },
    ],
  },
  {
    id: "hemoplasmose-felina",
    nomePt: "Hemoplasmose",
    nomeEn: "Hemoplasmosis",
    agente: "Mycoplasma haemofelis",
    hospedeiroNome: "Gato",
    hospedeiroEmoji: "🐈",
    revisado: true,
    sintomas: [
      { pt: "O tutor relata fraqueza e cansaço fácil.", en: "The owner reports weakness and easy fatigue." },
      { pt: "As mucosas estão pálidas (anemia).", en: "The mucous membranes are pale (anemia)." },
      { pt: "Há febre que oscila ao longo dos dias.", en: "There is a fever that fluctuates over the days." },
      { pt: "Observa-se icterícia leve.", en: "Mild jaundice is observed." },
      { pt: "O esfregaço sanguíneo mostra estruturas basofílicas aderidas à superfície das hemácias; anemia hemolítica regenerativa.", en: "The blood smear shows basophilic structures on the surface of the red cells; regenerative hemolytic anemia." },
    ],
  },
  {
    id: "erliquiose",
    nomePt: "Erliquiose monocítica",
    nomeEn: "Monocytic ehrlichiosis",
    agente: "Ehrlichia canis (carrapato Rhipicephalus sanguineus)",
    hospedeiroNome: "Cão",
    hospedeiroEmoji: "🐕",
    revisado: true,
    sintomas: [
      { pt: "O tutor relata febre e apatia após infestação por carrapatos.", en: "The owner reports fever and lethargy after a tick infestation." },
      { pt: "Há anorexia e perda de peso.", en: "There is anorexia and weight loss." },
      { pt: "Observa-se epistaxe, com sangramento nasal espontâneo.", en: "Epistaxis is seen, with spontaneous nosebleeds." },
      { pt: "A pele e as mucosas exibem petéquias e equimoses.", en: "The skin and mucous membranes show petechiae and ecchymoses." },
      { pt: "Na fase crônica, o hemograma revela pancitopenia com trombocitopenia acentuada.", en: "In the chronic phase, the blood count shows pancytopenia with marked thrombocytopenia." },
    ],
  },
  {
    id: "febre-aftosa",
    nomePt: "Febre aftosa",
    nomeEn: "Foot-and-mouth disease",
    agente: "Aphthovirus (FMDV) — notificação obrigatória",
    hospedeiroNome: "Bovino",
    hospedeiroEmoji: "🐄",
    revisado: true,
    sintomas: [
      { pt: "O produtor relata febre e queda abrupta na produção leiteira do rebanho.", en: "The farmer reports fever and an abrupt drop in the herd's milk production." },
      { pt: "Observa-se salivação intensa e filante, com baba pendendo do focinho.", en: "Profuse, stringy salivation is seen, with drool hanging from the muzzle." },
      { pt: "Na cavidade oral e na língua, há vesículas que se rompem em erosões dolorosas.", en: "In the oral cavity and on the tongue there are vesicles that rupture into painful erosions." },
      { pt: "O animal manca por lesões nos cascos.", en: "The animal is lame due to hoof lesions." },
      { pt: "Encontram-se vesículas no espaço interdigital e nos tetos; enfermidade de notificação obrigatória.", en: "Vesicles are found in the interdigital space and on the teats; a notifiable disease." },
    ],
  },
  {
    id: "raiva-paralitica",
    nomePt: "Raiva paralítica",
    nomeEn: "Paralytic rabies",
    agente: "Lyssavirus (transmitido pelo morcego-vampiro)",
    hospedeiroNome: "Bovino",
    hospedeiroEmoji: "🐄",
    revisado: true,
    sintomas: [
      { pt: "O produtor relata mudança de comportamento, com o animal isolando-se do rebanho.", en: "The farmer reports a change in behavior, with the animal isolating itself from the herd." },
      { pt: "Observa-se incoordenação e fraqueza dos membros posteriores.", en: "Incoordination and weakness of the hindlimbs are observed." },
      { pt: "Há salivação e dificuldade de deglutição.", en: "There is drooling and difficulty swallowing." },
      { pt: "Instala-se tenesmo e paralisia flácida ascendente.", en: "Tenesmus and ascending flaccid paralysis set in." },
      { pt: "O animal entra em decúbito; encontram-se marcas de mordida de morcego hematófago no dorso.", en: "The animal becomes recumbent; vampire-bat bite marks are found on the back." },
    ],
  },
  {
    id: "tristeza-parasitaria",
    nomePt: "Tristeza parasitária",
    nomeEn: "Tick fever",
    agente: "Babesia spp. + Anaplasma marginale (carrapato R. microplus)",
    hospedeiroNome: "Bovino",
    hospedeiroEmoji: "🐄",
    revisado: true,
    sintomas: [
      { pt: "O produtor relata febre alta e apatia em animal de área infestada por carrapatos.", en: "The farmer reports high fever and lethargy in an animal from a tick-infested area." },
      { pt: "Há anorexia e queda acentuada na produção.", en: "There is anorexia and a marked drop in production." },
      { pt: "As mucosas estão pálidas, indicando anemia intensa.", en: "The mucous membranes are pale, indicating severe anemia." },
      { pt: "Observa-se icterícia progressiva.", en: "Progressive jaundice is observed." },
      { pt: "A urina adquire cor de vinho (hemoglobinúria); esfregaço com parasitas intraeritrocitários.", en: "The urine turns wine-colored (hemoglobinuria); the smear shows intraerythrocytic parasites." },
    ],
  },
  {
    id: "botulismo",
    nomePt: "Botulismo",
    nomeEn: "Botulism",
    agente: "Toxina de Clostridium botulinum",
    hospedeiroNome: "Bovino",
    hospedeiroEmoji: "🐄",
    revisado: true,
    sintomas: [
      { pt: "O produtor relata fraqueza muscular que progride rapidamente.", en: "The farmer reports muscle weakness that progresses rapidly." },
      { pt: "O animal apresenta incoordenação e dificuldade de locomoção.", en: "The animal shows incoordination and difficulty walking." },
      { pt: "Instala-se paralisia flácida, sem dor à palpação.", en: "Flaccid paralysis sets in, with no pain on palpation." },
      { pt: "A língua fica flácida e protrusa, com incapacidade de apreender alimento e água (disfagia).", en: "The tongue becomes flaccid and protruding, with inability to grasp food and water (dysphagia)." },
      { pt: "Evolui para decúbito e morte por paralisia dos músculos respiratórios.", en: "It progresses to recumbency and death from paralysis of the respiratory muscles." },
    ],
  },
  {
    id: "pitiose",
    nomePt: "Pitiose (\"câncer do pântano\")",
    nomeEn: "Pythiosis (\"swamp cancer\")",
    agente: "Pythium insidiosum (oomiceto)",
    hospedeiroNome: "Equino",
    hospedeiroEmoji: "🐎",
    revisado: true,
    sintomas: [
      { pt: "O tratador relata uma ferida na pele que cresce rapidamente.", en: "The handler reports a skin wound that is growing rapidly." },
      { pt: "A lesão exibe tecido de granulação exuberante que se projeta para fora.", en: "The lesion shows exuberant granulation tissue protruding outward." },
      { pt: "O animal lambe e coça intensamente a região (prurido).", en: "The animal licks and scratches the area intensely (pruritus)." },
      { pt: "No interior da massa, palpam-se concreções necróticas amareladas e firmes (\"kunkers\").", en: "Within the mass, firm yellow necrotic concretions are palpated (\"kunkers\")." },
      { pt: "Na anamnese, há acesso a áreas alagadas e água parada.", en: "History reveals access to flooded areas and standing water." },
    ],
  },
  {
    id: "mormo",
    nomePt: "Mormo",
    nomeEn: "Glanders",
    agente: "Burkholderia mallei — notificação obrigatória",
    hospedeiroNome: "Equino",
    hospedeiroEmoji: "🐎",
    revisado: true,
    sintomas: [
      { pt: "O tratador relata secreção nasal purulenta persistente.", en: "The handler reports persistent purulent nasal discharge." },
      { pt: "À rinoscopia, observam-se nódulos e úlceras na mucosa nasal.", en: "On rhinoscopy, nodules and ulcers are seen on the nasal mucosa." },
      { pt: "Há emagrecimento e tosse.", en: "There is weight loss and coughing." },
      { pt: "Na pele, surgem úlceras dispostas ao longo de vasos linfáticos (\"farcino\").", en: "On the skin, ulcers appear along the lymphatic vessels (\"farcy\")." },
      { pt: "Palpam-se cordões linfáticos espessados e nodulares (linfangite); notificação obrigatória.", en: "Thickened, nodular lymphatic cords are palpated (lymphangitis); a notifiable disease." },
    ],
  },
  {
    id: "anemia-infecciosa-equina",
    nomePt: "Anemia infecciosa",
    nomeEn: "Infectious anemia",
    agente: "Lentivírus (EIAV, transmitido por mutucas)",
    hospedeiroNome: "Equino",
    hospedeiroEmoji: "🐎",
    revisado: true,
    sintomas: [
      { pt: "O tratador relata episódios recorrentes de febre.", en: "The handler reports recurrent episodes of fever." },
      { pt: "Há apatia e emagrecimento progressivo.", en: "There is lethargy and progressive weight loss." },
      { pt: "As mucosas estão pálidas (anemia).", en: "The mucous membranes are pale (anemia)." },
      { pt: "Observa-se edema frio na região ventral do peito e do abdome.", en: "Cool edema is seen on the ventral chest and abdomen." },
      { pt: "Encontram-se petéquias na mucosa; o teste de Coggins (IDGA) confirma o diagnóstico.", en: "Mucosal petechiae are found; the Coggins test (AGID) confirms the diagnosis." },
    ],
  },
];

/** Só doenças revisadas entram no sorteio diário e no autocomplete. */
export const PLAYABLE_DISEASES = DISEASES.filter((d) => d.revisado);
