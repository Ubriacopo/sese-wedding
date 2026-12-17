import { computed, ref } from 'vue'
import { stops, type Memory } from './content/passport'

const key = 'wedding-passport-v1'
function restore() {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
    if (Array.isArray(saved)) return stops.filter(id => saved.includes(id))
  } catch { /* Continue without storage. */ }
  return []
}

export const found = ref<Memory[]>(restore())
export const complete = computed(() => found.value.length === stops.length)
export const showPassport = ref(false)
export const latest = ref<Memory>()
let timer: number

export function collect(id: Memory) {
  if (found.value.includes(id)) return
  found.value.push(id)
  try {
    localStorage.setItem(key, JSON.stringify(found.value))
  } catch { /* Progress remains available on this page. */ }
  window.clearTimeout(timer)
  latest.value = complete.value ? undefined : id
  if (complete.value) showPassport.value = true
  else timer = window.setTimeout(() => { latest.value = undefined }, 2800)
}
