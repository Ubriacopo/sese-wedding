<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { letter, memories, stops } from '../content/passport'
import { wedding } from '../content/wedding'
import { complete, found, latest, showPassport } from '../hunt'
import Sprout from './Sprout.vue'

const dialog = ref<HTMLDialogElement>()
const missing = computed(() => stops.find(id => !found.value.includes(id)))
watch(showPassport, open => {
  if (open) dialog.value?.showModal()
  else dialog.value?.close()
}, { flush: 'post' })
</script>

<template>
  <section id="passaporto" class="page">
    <div class="book">
      <p class="eyebrow">Sette ricordi · Un viaggio</p>
      <h2>Il passaporto</h2>
      <p class="mx-auto max-w-sm text-sm">Cerca tra le pagine del nostro invito sette spiritelli con due foglioline sulla testa. Tocca ciascuno per colorare un timbro e scoprire la nostra lettera.</p>
      <ol class="my-8 flex flex-wrap justify-center gap-y-5">
        <li v-for="(id, index) in stops" :key="id" class="relative w-1/3 sm:w-1/4">
          <svg class="stamp" :class="{ inked: found.includes(id) }" :style="{ rotate: (index % 2 ? 9 : -8) + 'deg' }"
            viewBox="0 0 80 80" fill="none" stroke="currentColor" aria-hidden="true">
            <circle cx="40" cy="40" r="37" stroke-width="2"/>
            <circle cx="40" cy="40" r="32" stroke-dasharray="2 2"/>
            <path :d="memories[id].path" transform="translate(16 16)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
          </svg>
          <Sprout v-if="id === 'japan'" stop="japan" class="top-6 right-0 rotate-12"/>
          <span class="block px-1 text-xs">{{ memories[id].title }}</span>
          <span class="sr-only">{{ found.includes(id) ? 'Timbro raccolto' : 'Da trovare' }}</span>
        </li>
      </ol>
      <button class="min-h-11 text-sm underline underline-offset-4" @click="showPassport = true">
        {{ complete ? 'Leggi la nostra lettera' : found.length + ' di ' + stops.length + ' · Vuoi un indizio?' }}
      </button>
    </div>
    <div role="status" class="pointer-events-none fixed inset-x-0 bottom-6 z-30">
      <span v-if="latest" class="inline-block rounded-full bg-ink px-5 py-3 text-sm text-paper shadow-lg">
        {{ memories[latest].title }} · {{ found.length }} di {{ stops.length }} timbri
      </span>
    </div>
    <dialog ref="dialog" class="m-auto max-h-[85svh] w-[90vw] max-w-md rounded-xl bg-paper p-6 text-ink sm:p-10"
      aria-labelledby="passport-heading" @close="showPassport = false">
      <p class="eyebrow">{{ found.length }} di {{ stops.length }} timbri</p>
      <h3 id="passport-heading" class="my-5 font-serif text-4xl italic">{{ complete ? 'Per voi' : 'La caccia agli spiritelli' }}</h3>
      <template v-if="complete">
        <p class="font-serif text-xl leading-relaxed">{{ letter }}</p>
        <p class="mt-5 font-serif text-2xl italic">{{ wedding.names }}</p>
      </template>
      <template v-else>
        <p class="text-sm">Sette spiritelli verdi si nascondono nel sito. Li riconosci dalle due foglioline. Trovali tutti per aprire la nostra lettera.</p>
        <details v-if="missing" :key="missing" class="mt-5">
          <summary>Un indizio per {{ memories[missing].title }}</summary>
          <p>{{ memories[missing].hint }}</p>
        </details>
      </template>
      <a href="#passaporto" class="mr-5 inline-block py-3 text-sm underline" @click="showPassport = false">Vai ai timbri</a>
      <button class="action" autofocus @click="showPassport = false">Chiudi</button>
    </dialog>
  </section>
</template>

<style scoped>
#passaporto { padding-top: 0; }
.book { padding: 2rem .65rem 1rem; border: 1px solid var(--color-line); outline: 1px solid var(--color-line); outline-offset: 5px; border-radius: 1rem; background: linear-gradient(110deg, var(--color-panel), transparent 50%); }
.stamp { width: min(18vw, 5rem); margin: 0 auto .65rem; opacity: .31; color: var(--color-olive); }
.inked { opacity: 1; }
li:nth-child(odd) .inked { color: var(--rose); }
dialog::backdrop { background: #002c30aa; }
@media (prefers-reduced-motion: no-preference) {
  .inked { animation: stamp .35s ease-out; }
  @keyframes stamp { from { opacity: 0; transform: scale(1.35); } }
}
</style>
