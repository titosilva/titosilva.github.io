<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { DISEASES } from "../../data/game/diseases";
import { CASO_DESCRICOES } from "../../data/game/descriptions";

type Locale = "en" | "pt-br";
const props = defineProps<{ casoId: string }>();
const locale = ref<Locale>("pt-br");

const caso = computed(() => DISEASES.find((d) => d.id === props.casoId) ?? null);
const descricao = computed(() => CASO_DESCRICOES[props.casoId] ?? null);
const nome = computed(() =>
  caso.value ? (locale.value === "pt-br" ? caso.value.nomePt : caso.value.nomeEn) : "",
);

const T = {
  "pt-br": {
    back: "← Voltar ao índice de estudo",
    patient: "Espécie acometida",
    agent: "Agente etiológico",
    about: "Sobre o caso",
    notFound: "Caso não encontrado.",
    playClinic: "🔬 Jogar o Desafio Clínico",
    practice: "🎲 Modo prática",
  },
  en: {
    back: "← Back to the study index",
    patient: "Affected species",
    agent: "Etiologic agent",
    about: "About the case",
    notFound: "Case not found.",
    playClinic: "🔬 Play the Clinical Challenge",
    practice: "🎲 Practice mode",
  },
} as const;
const t = computed(() => T[locale.value]);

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
  <article class="w-full max-w-3xl mx-auto px-4 pb-16">
    <a
      href="/estudo"
      class="inline-block mt-4 mb-6 text-sm text-primary-light hover:opacity-80 underline underline-offset-4"
    >
      {{ t.back }}
    </a>

    <template v-if="caso && descricao">
      <header class="flex items-center gap-4 mb-6">
        <span class="text-6xl">{{ caso.hospedeiroEmoji }}</span>
        <div>
          <h1 class="text-3xl font-semibold text-primary-light">{{ nome }}</h1>
          <p class="text-white/60 italic">{{ caso.agente }}</p>
        </div>
      </header>

      <section class="mb-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <p class="text-[0.7rem] uppercase tracking-wide text-white/50 mb-1">{{ t.patient }}</p>
          <p class="text-secondary-light">{{ caso.hospedeiroEmoji }} {{ caso.hospedeiroNome }}</p>
        </div>
        <div>
          <p class="text-[0.7rem] uppercase tracking-wide text-white/50 mb-1">{{ t.agent }}</p>
          <p class="text-secondary-light">{{ caso.agente }}</p>
        </div>
      </section>

      <section class="mb-8">
        <p class="text-[0.7rem] uppercase tracking-wide text-white/50 mb-1">{{ t.about }}</p>
        <p class="text-white/90 leading-relaxed text-lg">
          {{ locale === "pt-br" ? descricao.pt : descricao.en }}
        </p>
      </section>

      <div class="flex flex-wrap gap-2">
        <a
          href="/jogo/clinica"
          class="px-4 py-2 rounded-md border border-primary-light text-primary-light font-semibold hover:bg-primary-light hover:text-primary-darkest"
        >
          {{ t.playClinic }}
        </a>
        <a
          href="/jogo/clinica/pratica"
          class="px-4 py-2 rounded-md border border-white/25 text-white/80 font-semibold hover:border-primary-light hover:text-primary-light"
        >
          {{ t.practice }}
        </a>
      </div>
    </template>

    <p v-else class="text-white/70">{{ t.notFound }}</p>
  </article>
</template>
