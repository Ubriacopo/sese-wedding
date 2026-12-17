<script setup lang="ts">
import { ref } from 'vue'
import PresenceForm from './components/PresenceForm.vue'
import GuestCredits from './components/GuestCredits.vue'
import Sprout from './components/Sprout.vue'
import Passport from './components/Passport.vue'
import { found, showPassport } from './hunt'
import { stops } from './content/passport'
import Miyajima from './components/Miyajima.vue'
import Keepsake from './components/Keepsake.vue'
import { wedding } from './content/wedding'
import faqs from './content/faqs.json'

const isDark = ref(document.documentElement.dataset.theme !== 'light')

function toggleTheme() {
  isDark.value = !isDark.value
  const theme = isDark.value ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark.value ? '#073e43' : '#ffffff')
  try {
    localStorage.setItem('wedding-theme', theme)
  } catch { /* The theme still works without storage. */
  }
}

const giftCopyStatus = ref('')
const ibanInput = ref<HTMLInputElement>()

async function copyGiftIban() {
  if (!wedding.gift.iban || !wedding.gift.accountHolder) return
  try {
    await navigator.clipboard.writeText(wedding.gift.iban.replace(/\s/g, ''))
    giftCopyStatus.value = 'IBAN copiato.'
  } catch {
    ibanInput.value?.focus()
    ibanInput.value?.select()
    giftCopyStatus.value = 'Selezione pronta: copia l’IBAN dal campo qui sopra.'
  }
}


const menu = ref(false)
const menuButton = ref<HTMLButtonElement>()
function closeMenuOnExit(event: FocusEvent) {
  if (event.currentTarget instanceof HTMLElement && event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) {
    menu.value = false
  }
}

const navigation = [
  ['benvenuti', 'Benvenuti'],
  ['passaporto', 'Passaporto'],
  ['giornata', 'Programma'],
  ['domande', 'FAQ'],
  ['regalo', 'Regalo'],
  ['presenza', 'Ci sarai?'],
]
</script>

<template>
  <a href="#main" class="sr-only focus:not-sr-only">Vai al contenuto</a>
  <header class="sticky top-0 z-20 border-b border-line bg-paper"
    @keydown.esc="menu = false; menuButton?.focus()"
    @focusout="closeMenuOnExit">
    <div class="mx-auto flex h-17 max-w-6xl items-center justify-between px-5 sm:px-10">
      <a href="#main" class="font-serif text-3xl" aria-label="Inizio" @click="menu = false">J<i class="accent">&amp;</i>A</a>
      <div class="flex items-center md:order-last">
        <button class="flex min-h-11 items-center gap-1 px-2 text-xs" aria-haspopup="dialog"
          :aria-label="'Caccia agli spiritelli, ' + found.length + ' di ' + stops.length + ' timbri'" @click="menu = false; showPassport = true">
          <svg width="20" viewBox="0 0 32 32" stroke="currentColor" fill="#bad9a9" stroke-width="1.6" aria-hidden="true">
            <path d="M16 27V18Q2 18 2 6Q15 6 16 18Q18 4 30 4Q29 18 16 18Z"/>
          </svg>
          {{ found.length }}/{{ stops.length }}
        </button>
        <button class="grid size-11 place-items-center" aria-label="Tema scuro" :aria-pressed="isDark" @click="toggleTheme">
          <svg width="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
            <g v-if="isDark">
              <circle cx="12" cy="12" r="5"/>
              <path v-for="i in 8" :key="i" :transform="`rotate(${i*45} 12 12)`" d="M12 1v2"/>
            </g>
            <path v-else d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/>
          </svg>
        </button>
        <button ref="menuButton" class="size-11 md:hidden" aria-controls="links" :aria-expanded="menu" aria-label="Menu" @click="menu = !menu">
          <svg width="24" class="mx-auto" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6">
            <path :d="menu ? 'M4 4L20 20M4 20L20 4' : 'M1 8H23M1 16H23'"/>
          </svg>
        </button>
      </div>
      <nav id="links" :class="{ expanded: menu }" aria-label="Menu principale" @click="menu = false">
        <a v-for="[id, title] in navigation" :key="id" :href="'#' + id">{{ title }}</a>
      </nav>
    </div>
  </header>
  <main id="main" class="text-center [overflow-wrap:anywhere]" @click="menu = false">
    <section class="cover">
      <Miyajima/>
      <Sprout stop="castle" class="blossom-spirit"/>
      <div class="opening relative">
        <p class="eyebrow">Ci sposiamo</p>
        <h1>{{ wedding.names.split('&')[0] }}<i class="accent">&amp;</i>{{ wedding.names.split('&')[1] }}</h1>
        <p class="font-serif text-3xl sm:text-4xl">{{ wedding.date || 'Data in arrivo' }}</p>
        <p class="mt-2 text-sm tracking-wider">{{ wedding.location || 'Luogo da confermare' }}</p>
        <a href="#presenza" class="action">Conferma la presenza</a>
      </div>
      <a class="absolute bottom-2 left-1/2 grid size-11 -translate-x-1/2 place-items-center rounded-full bg-paper/85" href="#benvenuti" aria-label="Scopri la nostra storia">↓</a>
    </section>
    <section id="benvenuti" class="page">
      <p class="eyebrow">Miyajima · Giappone</p>
      <h2>Benvenuti</h2>
      <p class="mx-auto max-w-lg font-serif text-2xl leading-relaxed sm:text-3xl">{{ wedding.welcome }}</p>
      <div class="mt-6 flex flex-wrap items-start justify-center gap-5">
        <div class="relative">
          <Sprout stop="comics" class="-top-6 left-2 -rotate-12"/>
          <Keepsake kind="glasses" label="I Wayfarer" story="Jacopo può viaggiare leggero, purché abbia con sé i suoi Ray-Ban Wayfarer."/>
        </div>
        <Keepsake kind="pin" label="La spilla" story="Una spilla smaltata a forma di gatto per la collezione di Agnese."/>
      </div>
      <GuestCredits/>
    </section>
    <Passport/>
    <section id="giornata" class="bg-panel">
      <div class="page">
        <p class="eyebrow">{{ wedding.date }}</p>
        <h2>La giornata</h2>
        <ol class="mx-auto max-w-md text-left">
          <li v-for="(event, index) in wedding.events" :key="event.title" class="grid grid-cols-[28%_1fr] border-t border-line py-6">
            <div class="relative font-serif text-2xl italic text-olive">
              {{ event.time || 'A seguire' }}
              <Sprout v-if="index === 1" stop="island" class="top-7 left-2"/>
            </div>
            <div>
              <h3 class="font-serif text-3xl">{{ event.title }}</h3>
              <p class="mt-1 text-sm">{{ event.venue || wedding.location || 'Luogo da confermare' }}</p>
              <p class="text-sm">{{ event.address }}</p>
              <a v-if="event.mapsUrl" :href="event.mapsUrl" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 items-center underline">Apri la mappa ↗</a>
            </div>
          </li>
        </ol>
        <Keepsake kind="dice" label="Il dado" story="Una partita dopo cena? Scegliete il gioco da tavolo, noi tiriamo i dadi."/>
      </div>
    </section>
    <section id="domande" class="page">
      <p class="eyebrow">FAQ</p>
      <h2>Domande frequenti</h2>
      <details v-for="(faq, index) in faqs" :key="faq.question">
        <summary>{{ faq.question }}</summary>
        <p class="relative pr-12">
          <Sprout v-if="index === 2" stop="alps" class="right-0 bottom-0 -rotate-12"/>
          {{ faq.deadline && wedding.rsvpDeadline ? 'Entro il ' + wedding.rsvpDeadline : faq.answer }}</p>
      </details>
      <details v-if="wedding.travel"><summary>Come arrivare?</summary><p>{{ wedding.travel }}</p></details>
      <details v-if="wedding.accommodation"><summary>Dove dormire?</summary><p>{{ wedding.accommodation }}</p></details>
    </section>
    <section id="regalo" class="bg-panel">
      <div class="page">
        <div class="relative mx-auto w-fit">
          <Sprout stop="degree" class="-right-6 -top-2 rotate-12"/>
          <Keepsake kind="soot" label="Un piccolo Susuwatari" story="Una pallina di fuliggine scappata dal mondo di Ghibli, pronta a partire con noi."/>
        </div>
        <h2>{{ wedding.gift.title }}</h2>
        <p>{{ wedding.gift.message }}</p>
        <div v-if="wedding.gift.iban && wedding.gift.accountHolder" class="mt-6">
          <p>Intestatario · {{ wedding.gift.accountHolder }}</p>
          <label for="iban" class="eyebrow">IBAN</label>
          <input id="iban" ref="ibanInput" class="block w-full text-center text-sm" readonly :value="wedding.gift.iban">
          <p v-if="wedding.gift.reference">Causale · {{ wedding.gift.reference }}</p>
          <button class="action" @click="copyGiftIban">Copia IBAN</button>
          <p role="status">{{ giftCopyStatus }}</p>
        </div>
        <p v-else class="mt-4 text-sm">{{ wedding.gift.placeholder }}</p>
      </div>
    </section>
    <section id="presenza" class="page">
      <p class="eyebrow">Conferma di partecipazione</p>
      <h2>Ci sarai?</h2>
      <p v-if="wedding.rsvpDeadline" class="mb-6">Rispondi entro il {{ wedding.rsvpDeadline }}.</p>
      <PresenceForm/>
      <a v-if="wedding.rsvpEmail" :href="'mailto:' + wedding.rsvpEmail" class="mt-4 inline-block underline">Scrivici via email</a>
    </section>
    <footer class="border-t border-line py-8">
      <p class="font-serif text-3xl italic">{{ wedding.names }}</p>
      <div class="relative mx-auto w-fit">
        <a href="#main" class="inline-flex min-h-11 items-center text-sm">Torna su ↑</a>
        <Sprout stop="family" class="-right-11 top-1 -rotate-12"/>
      </div>
    </footer>
  </main>
</template>
