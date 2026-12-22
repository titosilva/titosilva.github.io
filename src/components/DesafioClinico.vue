<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { PLAYABLE_DISEASES, type Disease } from "../data/game/diseases";
import { localDateString, pickDaily } from "../data/game/engine";

type Locale = "en" | "pt-br";
const locale = ref<Locale>("pt-br");

const props = defineProps<{ mode?: "daily" | "practice" }>();
const practice = props.mode === "practice";

const GAME_URL = "https://titosilva.github.io/jogo/clinica";
const DAILY_URL = "/jogo/clinica";
const FAUNA_URL = "/jogo";
const PRACTICE_URL = "/jogo/clinica/pratica";
const ESTUDO_URL = "/estudo";
const REPORT_BASE = "https://github.com/titosilva/titosilva.github.io/issues/new";

const T = {
  "pt-br": {
    title: "Desafio Clínico",
    subtitle: "Diagnostique a doença a partir dos sintomas.",
    host: "Paciente",
    symptoms: "Sintomas",
    hiddenSymptom: "sintoma ainda oculto",
    prompt: "Qual é a doença?",
    placeholder: "Digite o nome de uma doença…",
    guessBtn: "Diagnosticar",
    guesses: "tentativas",
    won: "Diagnóstico correto! 🎉",
    wonIn: (n: number) => `Você diagnosticou em ${n} ${n === 1 ? "tentativa" : "tentativas"}.`,
    agentLabel: "Agente etiológico",
    already: "Você já tentou essa doença.",
    notFound: "Doença não encontrada na lista.",
    wrongHint: "Não é essa. Revelamos mais um sintoma.",
    share: "Compartilhar",
    copied: "Copiado!",
    shareLine: (n: number) => `Desafio Clínico resolvido em ${n} ${n === 1 ? "tentativa" : "tentativas"}.`,
    report: "Reportar problema",
    reportHint: "Encontrou um erro no quadro clínico? Reporte no GitHub.",
    backToFauna: "🐾 Ir para a Fauna do dia",
    suggestFauna: "Gostou? Descubra também o animal do dia:",
    practiceTitle: "🔬 Desafio Clínico — Modo prática",
    practiceSub: "Um caso aleatório foi sorteado. Diagnostique quantas vezes quiser!",
    newRandom: "🎲 Novo caso",
    detailsBtn: "📖 Ver detalhes do caso",
    toDailyCta: "← Voltar ao caso do dia",
    practiceCta: "🎲 Modo prática (caso aleatório)",
    studyCta: "📚 Explorar animais e casos",
  },
  en: {
    title: "Clinical Challenge",
    subtitle: "Diagnose the disease from the symptoms.",
    host: "Patient",
    symptoms: "Symptoms",
    hiddenSymptom: "symptom still hidden",
    prompt: "Which disease is it?",
    placeholder: "Type a disease name…",
    guessBtn: "Diagnose",
    guesses: "attempts",
    won: "Correct diagnosis! 🎉",
    wonIn: (n: number) => `You diagnosed it in ${n} ${n === 1 ? "attempt" : "attempts"}.`,
    agentLabel: "Etiologic agent",
    already: "You already tried that disease.",
    notFound: "Disease not found in the list.",
    wrongHint: "Not this one. One more symptom revealed.",
    share: "Share",
    copied: "Copied!",
    shareLine: (n: number) => `Clinical Challenge solved in ${n} ${n === 1 ? "attempt" : "attempts"}.`,
    report: "Report a problem",
    reportHint: "Found an error in the clinical picture? Report it on GitHub.",
    backToFauna: "🐾 Go to today's Fauna",
    suggestFauna: "Enjoyed it? Discover the animal of the day too:",
    practiceTitle: "🔬 Clinical Challenge — Practice mode",
    practiceSub: "A random case has been drawn. Diagnose as many times as you like!",
    newRandom: "🎲 New case",
    detailsBtn: "📖 See case details",
    toDailyCta: "← Back to today's case",
    practiceCta: "🎲 Practice mode (random case)",
    studyCta: "📚 Browse animals and cases",
  },
} as const;

const t = computed(() => T[locale.value]);
const diseaseName = (d: Disease) => (locale.value === "pt-br" ? d.nomePt : d.nomeEn);

const pool = PLAYABLE_DISEASES;
const dateStr = localDateString();
// Diário: mesmo caso por data. Prática: caso aleatório, sem persistência.
const target = practice
  ? pool[Math.floor(Math.random() * pool.length)]
  : pickDaily(pool, dateStr);
const storageKey = `clinica-do-dia:${dateStr}`;
const caseDetailUrl = `/estudo/casos/${target.id}`;

function novoAleatorio() {
  window.location.reload();
}

const guessIds = ref<string[]>([]);
const query = ref("");
const highlight = ref(0);
const showSuggestions = ref(false);
const message = ref("");
const copied = ref(false);

const guesses = computed<Disease[]>(() =>
  guessIds.value.map((id) => pool.find((d) => d.id === id)!).filter(Boolean),
);
const solved = computed(() => guessIds.value.includes(target.id));
const wrongCount = computed(() => guesses.value.filter((d) => d.id !== target.id).length);

// [0] aparece de início; cada erro revela mais um. Ao acertar, mostra todos.
const revealedCount = computed(() =>
  solved.value
    ? target.sintomas.length
    : Math.min(1 + wrongCount.value, target.sintomas.length),
);

const normalize = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

const suggestions = computed<Disease[]>(() => {
  const q = normalize(query.value);
  const available = pool
    .filter((d) => !guessIds.value.includes(d.id))
    .sort((a, b) => diseaseName(a).localeCompare(diseaseName(b), "pt-BR"));
  if (!q) return available;
  return available.filter(
    (d) => normalize(d.nomePt).includes(q) || normalize(d.nomeEn).includes(q),
  );
});

function save() {
  if (practice) return;
  try {
    localStorage.setItem(storageKey, JSON.stringify(guessIds.value));
  } catch {
    /* ignore */
  }
}
function load() {
  if (practice) return;
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) guessIds.value = JSON.parse(raw);
  } catch {
    /* ignore */
  }
}

function submitGuess(disease?: Disease) {
  message.value = "";
  const picked =
    disease ??
    suggestions.value[highlight.value] ??
    pool.find(
      (d) => normalize(d.nomePt) === normalize(query.value) || normalize(d.nomeEn) === normalize(query.value),
    );

  if (!picked) {
    message.value = t.value.notFound;
    return;
  }
  if (guessIds.value.includes(picked.id)) {
    message.value = t.value.already;
    return;
  }
  guessIds.value = [...guessIds.value, picked.id];
  query.value = "";
  highlight.value = 0;
  showSuggestions.value = false;
  if (picked.id !== target.id) message.value = t.value.wrongHint;
  save();
}

function onKeydown(e: KeyboardEvent) {
  if (!suggestions.value.length) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    highlight.value = (highlight.value + 1) % suggestions.value.length;
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    highlight.value = (highlight.value - 1 + suggestions.value.length) % suggestions.value.length;
  } else if (e.key === "Escape") {
    showSuggestions.value = false;
  }
}

function reportUrl(): string {
  const title = `[Desafio Clínico] Problema em ${target.nomePt}`;
  const lines = [
    "Tipo de problema: ( ) bug  ( ) erro conceitual/clínico",
    "",
    `Doença: ${target.nomePt} — id: ${target.id}`,
    "Sintoma/dado envolvido: ",
    "",
    "Descrição do problema:",
    "",
    "",
    `— reportado a partir do Desafio Clínico em ${dateStr}`,
  ];
  const params = new URLSearchParams({ title, body: lines.join("\n") });
  return `${REPORT_BASE}?${params.toString()}`;
}

async function share() {
  const text = [
    `${t.value.title} — ${dateStr}`,
    t.value.shareLine(guesses.value.length),
    GAME_URL,
  ].join("\n");
  try {
    await navigator.clipboard.writeText(text);
    copied.value = true;
    setTimeout(() => (copied.value = false), 2000);
  } catch {
    /* ignore */
  }
}

onMounted(() => {
  const stored = localStorage?.getItem("lang");
  locale.value = stored === "pt-br" ? "pt-br" : "en";
  window.addEventListener("locale-change", (e: Event) => {
    const detail = (e as CustomEvent<{ locale: Locale }>).detail;
    if (detail?.locale) locale.value = detail.locale;
  });
  load();
});
</script>

<template>
  <div class="w-full max-w-250 mx-auto px-4 pb-16">
    <header class="text-center mt-4 mb-6">
      <h1 class="text-4xl font-semibold text-primary-light">
        {{ practice ? t.practiceTitle : `🔬 ${t.title}` }}
      </h1>
      <p class="text-white/70 mt-1">{{ practice ? t.practiceSub : t.subtitle }}</p>
      <div class="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm">
        <a
          v-if="practice"
          :href="DAILY_URL"
          class="text-primary-light hover:opacity-80 underline underline-offset-4"
        >
          {{ t.toDailyCta }}
        </a>
        <a
          :href="FAUNA_URL"
          class="text-primary-light hover:opacity-80 underline underline-offset-4"
        >
          {{ t.backToFauna }}
        </a>
      </div>
    </header>

    <!-- Ficha do paciente -->
    <div class="border border-primary-light/40 rounded-md p-4 mb-4">
      <div class="flex items-center gap-2 mb-3">
        <span class="text-3xl">{{ target.hospedeiroEmoji }}</span>
        <div>
          <p class="text-[0.7rem] uppercase tracking-wide text-white/50">{{ t.host }}</p>
          <p class="font-semibold">{{ target.hospedeiroNome }}</p>
        </div>
      </div>

      <p class="text-[0.7rem] uppercase tracking-wide text-white/50 mb-2">{{ t.symptoms }}</p>
      <ul class="space-y-1.5">
        <li
          v-for="(s, i) in target.sintomas"
          :key="i"
          class="flex items-start gap-2 text-sm"
        >
          <template v-if="i < revealedCount">
            <span class="text-secondary-light mt-0.5">▸</span>
            <span>{{ locale === "pt-br" ? s.pt : s.en }}</span>
          </template>
          <template v-else>
            <span class="text-white/25 mt-0.5">🔒</span>
            <span class="text-white/25 italic">{{ t.hiddenSymptom }}</span>
          </template>
        </li>
      </ul>
    </div>

    <!-- Vitória -->
    <div
      v-if="solved"
      class="border-2 border-secondary-light rounded-md p-4 mb-2 text-center bg-secondary-light/10"
    >
      <p class="text-xl font-semibold text-secondary-light">{{ t.won }}</p>
      <p class="mt-1">
        <strong>{{ diseaseName(target) }}</strong>
      </p>
      <p class="text-white/80 text-sm">
        {{ t.agentLabel }}: <em class="text-white/70">{{ target.agente }}</em>
      </p>
      <p class="text-white/80">{{ t.wonIn(guesses.length) }}</p>
      <div class="mt-3 flex flex-wrap items-center justify-center gap-2">
        <button
          class="px-4 py-2 rounded-md bg-secondary-light text-primary-darkest font-semibold cursor-pointer hover:opacity-90"
          @click="share"
        >
          {{ copied ? t.copied : t.share }}
        </button>
        <a
          :href="caseDetailUrl"
          class="px-4 py-2 rounded-md border border-primary-light text-primary-light font-semibold hover:bg-primary-light hover:text-primary-darkest"
        >
          {{ t.detailsBtn }}
        </a>
        <button
          v-if="practice"
          class="px-4 py-2 rounded-md border border-primary-light text-primary-light font-semibold cursor-pointer hover:bg-primary-light hover:text-primary-darkest"
          @click="novoAleatorio"
        >
          {{ t.newRandom }}
        </button>
      </div>
      <template v-if="!practice">
        <p class="mt-4 text-sm text-white/80">{{ t.suggestFauna }}</p>
        <a
          :href="FAUNA_URL"
          class="inline-block mt-1 px-4 py-2 rounded-md border border-primary-light text-primary-light font-semibold hover:bg-primary-light hover:text-primary-darkest"
        >
          {{ t.backToFauna }}
        </a>
      </template>
    </div>

    <!-- Input -->
    <div v-if="!solved" class="relative mb-2">
      <div class="flex gap-2">
        <input
          v-model="query"
          type="text"
          :placeholder="t.placeholder"
          class="flex-1 bg-primary-darkest border-2 border-primary-light rounded-md px-3 py-2 outline-none focus:border-primary-light"
          @focus="showSuggestions = true"
          @input="showSuggestions = true; highlight = 0"
          @keydown="onKeydown"
          @keydown.enter.prevent="submitGuess()"
        />
        <button
          class="px-4 py-2 rounded-md bg-primary-light text-primary-darkest font-semibold cursor-pointer hover:opacity-90"
          @click="submitGuess()"
        >
          {{ t.guessBtn }}
        </button>
      </div>

      <ul
        v-if="showSuggestions && suggestions.length"
        class="absolute z-40 mt-1 w-full bg-primary-darkest border-2 border-primary-light rounded-md overflow-hidden max-h-72 overflow-y-auto"
      >
        <li
          v-for="(s, i) in suggestions"
          :key="s.id"
          class="px-3 py-2 cursor-pointer flex items-center gap-2"
          :class="i === highlight ? 'bg-primary-light/20' : 'hover:bg-primary-light/10'"
          @mouseenter="highlight = i"
          @mousedown.prevent="submitGuess(s)"
        >
          <span>{{ diseaseName(s) }}</span>
        </li>
      </ul>
      <p v-if="message" class="text-yellow-400 text-sm mt-1">{{ message }}</p>
    </div>

    <div class="flex items-center justify-between gap-2 mt-2">
      <p class="text-white/60 text-sm">{{ guesses.length }} {{ t.guesses }}</p>
      <a
        :href="reportUrl()"
        target="_blank"
        rel="noopener noreferrer"
        class="text-xs text-white/50 hover:text-primary-light underline underline-offset-4"
        :title="t.reportHint"
      >
        🐞 {{ t.report }}
      </a>
    </div>

    <!-- Chamadas: Modo prática e Estudo -->
    <div class="mt-10 border-t border-primary-light/25 pt-8 text-center">
      <div class="flex flex-wrap items-center justify-center gap-2">
        <a
          v-if="!practice"
          :href="PRACTICE_URL"
          class="inline-block px-4 py-2 rounded-md border border-white/25 text-white/80 font-semibold hover:border-primary-light hover:text-primary-light"
        >
          {{ t.practiceCta }}
        </a>
        <a
          :href="ESTUDO_URL"
          class="inline-block px-4 py-2 rounded-md border border-white/25 text-white/80 font-semibold hover:border-primary-light hover:text-primary-light"
        >
          {{ t.studyCta }}
        </a>
      </div>
    </div>
  </div>
</template>
