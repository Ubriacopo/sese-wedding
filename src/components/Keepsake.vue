<script setup lang="ts">
import { ref } from 'vue'

defineProps<{ kind: 'glasses' | 'pin' | 'dice' | 'soot', label: string, story: string }>()
const open = ref(false)
</script>

<template>
  <div class="relative inline-block">
    <button class="charm" :aria-label="label" :aria-expanded="open" @click="open = !open" @keydown.esc="open = false">
      <svg viewBox="0 0 64 54" stroke="#385252" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8" fill="#ffdbad" aria-hidden="true">
        <g v-if="kind === 'glasses'" fill="#28484c" transform="rotate(-10 32 27)">
          <path d="M2 17Q14 14 29 18H35Q48 14 62 17V22C58 23 62 40 47 39C34 39 38 23 32 23S30 39 17 39S6 24 2 22Z"/>
          <path stroke="white" d="M12 27l5-6m0 8 6-7m21 5 5-6m0 8 6-7"/>
        </g>
        <g v-else-if="kind === 'soot'" fill="#283939">
          <path d="M6 38l10-5-7-10 11 2-1-11 9 6 6-10 4 11 11-6-3 10 11 1-8 7 9 5-12 1 1 9-9-5-5 8-7-8-10 4 2-9Z"/>
          <circle v-for="x in [27,38]" :key="x" :cx="x" cy="30" r="6" fill="white"/>
          <path stroke-width="4" d="M28 30h.1m9 0h.1"/>
          <path fill="#ffcd84" d="M9 3l2 5 6 1-5 3 1 6-4-4-5 3 2-6-5-3 6-1Z"/>
        </g>
        <g v-else-if="kind === 'dice'" transform="rotate(15 32 27)">
          <rect x="14" y="9" width="36" height="36" rx="7" fill="#f3b4aa"/>
          <path stroke-width="5" d="M23 18h.1m18 0h.1M32 27h.1M23 36h.1m18 0h.1"/>
        </g>
        <g v-else-if="kind === 'pin'" stroke="#ac7839" stroke-width="3">
          <path fill="#ffe1ce" d="M12 26L14 5L27 15Q32 13 38 15L51 6L53 27C63 57 1 57 12 26Z"/>
          <path d="M23 27v2m18-2v2m-11 3h4m-22 2-8-2m10 6-8 2m46-6 8-2m-10 6 8 2"/>
        </g>
      </svg>
    </button>
    <p v-if="open" class="mx-auto max-w-xs pb-4 font-serif text-xl italic">{{ story }}</p>
  </div>
</template>

<style scoped>
.charm { padding: .5rem; width: 4.5rem; transition: transform .2s; }
.charm:hover, .charm[aria-expanded=true] { transform: rotate(9deg) scale(1.12); }
</style>
