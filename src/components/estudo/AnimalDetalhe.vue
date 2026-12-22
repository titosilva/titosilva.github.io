<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { ANIMALS } from "../../data/game/animals";
import { ANIMAL_DESCRICOES } from "../../data/game/descriptions";

type Locale = "en" | "pt-br";
const props = defineProps<{ animalId: string }>();
const locale = ref<Locale>("pt-br");

const animal = computed(() => ANIMALS.find((a) => a.id === props.animalId) ?? null);
const descricao = computed(() => ANIMAL_DESCRICOES[props.animalId] ?? null);
const taxonomia = computed(() =>
  animal.value ? animal.value.taxonomia.map((r) => r.name).join(" › ") : "",
);

const T = {
  "pt-br": {
    back: "← Voltar ao índice de estudo",
    classification: "Classificação",
    about: "Sobre",
    notFound: "Animal não encontrado.",
    playFauna: "🐾 Jogar a Fauna",
    practice: "🎲 Modo prática",
  },
  en: {
    back: "← Back to the study index",
    classification: "Classification",
    about: "About",
    notFound: "Animal not found.",
    playFauna: "🐾 Play Fauna",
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

    <template v-if="animal && descricao">
      <header class="flex items-center gap-4 mb-6">
        <span class="text-6xl">{{ animal.emoji }}</span>
        <div>
          <h1 class="text-3xl font-semibold text-primary-light">{{ animal.nomeComum }}</h1>
          <p class="text-white/60 italic">{{ animal.nomeCientifico }}</p>
        </div>
      </header>

      <section class="mb-6">
        <p class="text-[0.7rem] uppercase tracking-wide text-white/50 mb-1">
          {{ t.classification }}
        </p>
        <p class="text-secondary-light">{{ taxonomia }}</p>
      </section>

      <section class="mb-8">
        <p class="text-[0.7rem] uppercase tracking-wide text-white/50 mb-1">{{ t.about }}</p>
        <p class="text-white/90 leading-relaxed text-lg">
          {{ locale === "pt-br" ? descricao.pt : descricao.en }}
        </p>
      </section>

      <div class="flex flex-wrap gap-2">
        <a
          href="/jogo"
          class="px-4 py-2 rounded-md border border-primary-light text-primary-light font-semibold hover:bg-primary-light hover:text-primary-darkest"
        >
          {{ t.playFauna }}
        </a>
        <a
          href="/jogo/pratica"
          class="px-4 py-2 rounded-md border border-white/25 text-white/80 font-semibold hover:border-primary-light hover:text-primary-light"
        >
          {{ t.practice }}
        </a>
      </div>
    </template>

    <p v-else class="text-white/70">{{ t.notFound }}</p>
  </article>
</template>
