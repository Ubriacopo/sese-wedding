<script setup lang="ts">
import { ref } from 'vue'
import type { memories, Memory } from '../content/passport'

const { memory } = defineProps<{ memory: (typeof memories)[Memory] }>()
const files = import.meta.glob<string>('../assets/ricordi/*.{jpg,jpeg,png,webp,avif}', {
  eager: true, query: '?url', import: 'default',
})
const photo = Object.entries(files).find(([file]) => file.startsWith('../assets/ricordi/' + memory.photo + '.'))?.[1]
const failed = ref(false)
</script>

<template>
  <figure class="print">
    <img v-if="photo && !failed" :src="photo" :alt="memory.title" class="aspect-square w-full object-cover" @error="failed = true">
    <div v-else class="placeholder">
      <svg viewBox="0 0 48 48" width="32%" fill="none" stroke="currentColor" stroke-width="1.4"
        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path :d="memory.path"/>
      </svg>
      <span class="text-[10px] uppercase tracking-[.2em]">Foto in arrivo</span>
    </div>
    <figcaption id="passport-heading" class="mt-4 font-serif text-3xl italic">{{ memory.title }}</figcaption>
  </figure>
  <p class="mt-7 text-pretty leading-relaxed">{{ memory.story }}</p>
</template>

<style scoped>
.print {
  width: min(100%, 19rem, 42svh);
  margin: .4rem auto 0;
  background: #fffef9;
  color: #224d4b;
  padding: .8rem .8rem 1.15rem;
  box-shadow: 0 1px 3px #18343026, 0 9px 24px #18343022;
  transform: rotate(-2deg);
}
.placeholder {
  display: flex;
  aspect-ratio: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  background: linear-gradient(145deg, #c0ddd8, #fff1d9 60%, #f6c6ba);
}
@media (prefers-reduced-motion: no-preference) {
  .print { animation: develop .4s ease-out; }
  @keyframes develop { from { opacity: .3; transform: translateY(10px) rotate(1deg); } }
}
</style>
