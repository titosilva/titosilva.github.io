<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { PLAYABLE } from "../../data/game/animals";
import { PLAYABLE_DISEASES } from "../../data/game/diseases";

type Locale = "en" | "pt-br";
const locale = ref<Locale>("pt-br");
const query = ref("");

const T = {
  "pt-br": {
    title: "Estudo — Animais e Casos",
    subtitle:
      "Explore as espécies e os casos clínicos do jogo com descrições técnicas. Ferramenta de estudo, sem revelar as características do jogo.",
    searchPlaceholder: "Buscar animal ou caso…",
    animals: "Animais",
    cases: "Casos clínicos",
    none: "Nada encontrado.",
    backGames: "Voltar aos jogos",
  },
  en: {
    title: "Study — Animals and Cases",
    subtitle:
      "Explore the game's species and clinical cases with technical descriptions. A study tool, without revealing the game's traits.",
    searchPlaceholder: "Search animal or case…",
    animals: "Animals",
    cases: "Clinical cases",
    none: "Nothing found.",
    backGames: "Back to the games",
  },
} as const;
const t = computed(() => T[locale.value]);

const normalize = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

const animals = computed(() =>
  [...PLAYABLE].sort((a, b) => a.nomeComum.localeCompare(b.nomeComum, "pt-BR")),
);
const cases = computed(() =>
  [...PLAYABLE_DISEASES].sort((a, b) =>
    (locale.value === "pt-br" ? a.nomePt : a.nomeEn).localeCompare(
      locale.value === "pt-br" ? b.nomePt : b.nomeEn,
      "pt-BR",
    ),
  ),
);
const caseName = (d: (typeof PLAYABLE_DISEASES)[number]) =>
  locale.value === "pt-br" ? d.nomePt : d.nomeEn;

const filteredAnimals = computed(() => {
  const q = normalize(query.value);
  if (!q) return animals.value;
  return animals.value.filter(
    (a) => normalize(a.nomeComum).includes(q) || normalize(a.nomeCientifico).includes(q),
  );
});
const filteredCases = computed(() => {
  const q = normalize(query.value);
  if (!q) return cases.value;
  return cases.value.filter(
    (d) => normalize(d.nomePt).includes(q) || normalize(d.nomeEn).includes(q),
  );
});

onMounted(() => {
  const stored = localStorage?.getItem("lang");
  locale.value = stored === "pt-br" ? "pt-br" : "en";
  window.addEventListener("locale-change", (e: Event) => {
    const detail = (e as CustomEvent<{ locale: Locale }>).detail;
    if (detail?.locale) locale.value = detail.locale;
  });
});
</script>

<template>
  <div class="w-full max-w-5xl mx-auto px-4 pb-16">
    <header class="text-center mt-4 mb-6">
      <h1 class="text-4xl font-semibold text-primary-light">📚 {{ t.title }}</h1>
      <p class="text-white/70 mt-1 max-w-2xl mx-auto">{{ t.subtitle }}</p>
    </header>

    <input
      v-model="query"
      type="text"
      :placeholder="t.searchPlaceholder"
      class="w-full bg-primary-darkest border-2 border-primary-light rounded-md px-3 py-2 outline-none focus:border-primary-light mb-8"
    />

    <!-- Casos clínicos -->
    <section class="mb-10">
      <h2 class="text-2xl text-primary-light mb-3">🔬 {{ t.cases }}</h2>
      <div v-if="filteredCases.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        <a
          v-for="d in filteredCases"
          :key="d.id"
          :href="`/estudo/casos/${d.id}`"
          class="flex items-center gap-3 border border-white/15 rounded-md p-3 hover:border-primary-light hover:bg-primary-light/5"
        >
          <span class="text-2xl">{{ d.hospedeiroEmoji }}</span>
          <div class="min-w-0">
            <p class="font-medium truncate">{{ caseName(d) }}</p>
            <p class="text-white/50 text-xs truncate">{{ d.hospedeiroNome }}</p>
          </div>
        </a>
      </div>
      <p v-else class="text-white/50 text-sm">{{ t.none }}</p>
    </section>

    <!-- Animais -->
    <section>
      <h2 class="text-2xl text-primary-light mb-3">🐾 {{ t.animals }}</h2>
      <div v-if="filteredAnimals.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        <a
          v-for="a in filteredAnimals"
          :key="a.id"
          :href="`/estudo/animais/${a.id}`"
          class="flex items-center gap-3 border border-white/15 rounded-md p-3 hover:border-primary-light hover:bg-primary-light/5"
        >
          <span class="text-2xl">{{ a.emoji }}</span>
          <div class="min-w-0">
            <p class="font-medium truncate">{{ a.nomeComum }}</p>
            <p class="text-white/50 text-xs italic truncate">{{ a.nomeCientifico }}</p>
          </div>
        </a>
      </div>
      <p v-else class="text-white/50 text-sm">{{ t.none }}</p>
    </section>

    <div class="mt-10 border-t border-primary-light/25 pt-8 text-center flex flex-wrap justify-center gap-2">
      <a
        href="/jogo"
        class="px-4 py-2 rounded-md border border-primary-light text-primary-light font-semibold hover:bg-primary-light hover:text-primary-darkest"
      >
        🐾 Fauna
      </a>
      <a
        href="/jogo/clinica"
        class="px-4 py-2 rounded-md border border-primary-light text-primary-light font-semibold hover:bg-primary-light hover:text-primary-darkest"
      >
        🔬 {{ locale === "pt-br" ? "Desafio Clínico" : "Clinical Challenge" }}
      </a>
    </div>
  </div>
</template>
