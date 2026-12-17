<script setup lang="ts">
import { collect, found } from '../hunt'
import { memories, type Memory } from '../content/passport'

defineProps<{ stop: Memory }>()
</script>

<template>
  <button class="sprout" :aria-label="'Spiritello · ' + memories[stop].title"
    :aria-pressed="found.includes(stop)" @click="collect(stop)">
    <svg viewBox="0 0 36 36" width="27" fill="#c7e1a6" stroke="#477460" stroke-width="1.4" stroke-linecap="round" aria-hidden="true">
      <path d="M18 14Q6 13 6 4Q17 4 18 14Q20 4 30 4Q29 14 18 14Z"/>
      <template v-if="!found.includes(stop)">
        <path d="M5 30Q3 13 18 13T31 30Z"/>
        <path stroke-width="3" d="M13 22v1m10-1v1"/>
        <path d="M1 30h34M7 31q-1-8 5-3l1 3Zm16 0q1-8 6-3v3Z"/>
      </template>
      <path v-else d="M18 14v10m-7 0 6 6 10-12" fill="none" stroke-width="3"/>
    </svg>
  </button>
</template>

<style scoped>
.sprout { position: absolute; z-index: 1; width: 44px; height: 44px; display: grid; place-items: center; }
.sprout[aria-pressed=true] { opacity: .6; }
:root[data-theme=dark] .sprout svg { stroke: #87af84; }
</style>
