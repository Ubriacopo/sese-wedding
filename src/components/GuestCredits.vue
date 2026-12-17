<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { supabase } from '../lib/supabase'

const paused = ref(false)
const guestNames = ref<string[]>([])

onMounted(async () => {
  if (!supabase) return
  try {
    const {data, error} = await supabase.rpc('guest_credits')
    if (error || !Array.isArray(data)) return
    guestNames.value = data.flatMap((row: { guest_name?: unknown }) =>
      typeof row?.guest_name === 'string' && row.guest_name.trim() ? [row.guest_name.trim()] : [])
  } catch {
    guestNames.value = []
  }

})
</script>

<template>
  <div v-if="guestNames.length" class="mt-9">
    <p class="eyebrow">Con la partecipazione di</p>
    <div class="roll">
      <ul :style="{'animation-duration': Math.max(12, guestNames.length * 2) + 's', 'animation-play-state': paused ? 'paused' : 'running'}">
        <li v-for="(name, index) in guestNames" :key="index">{{ name }}</li>
      </ul>
    </div>
    <button class="min-h-11 text-xs underline motion-reduce:hidden" @click="paused = !paused">{{ paused ? 'Riprendi' : 'Pausa' }}</button>
  </div>
</template>

<style scoped>
.roll { height: 9rem; overflow: hidden; mask-image: linear-gradient(transparent, black 20% 80%, transparent); }
ul { font: italic 1.6rem/1.5 var(--font-serif); animation: credits linear infinite; }
@keyframes credits { from { transform: translateY(7rem); } to { transform: translateY(-100%); } }
@media (prefers-reduced-motion: reduce) {
  .roll { overflow: auto; mask-image: none; }
  ul { animation: none; }
}
</style>
