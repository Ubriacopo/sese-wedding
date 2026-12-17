<script setup lang="ts">
import { computed, nextTick, onMounted, reactive, ref } from 'vue'
import { supabase } from '../lib/supabase'



const invitationParams = new URLSearchParams(window.location.search)
// Also accept invitation parameters appended to the RSVP anchor.
const fragmentParams = new URLSearchParams(window.location.hash.split('?')[1]?.split('#')[0] ?? '')
const form = reactive({ count: null as number | null, notes: '', bringCompanion: false, companionName: '' })
const byHeadcount = ref(false)
const allowPlusOne = ref(false)
let nextPersonId = 0
const addedPeople = ref([{ id: nextPersonId++, name: '', attending: '' }])
const loadedInvitation = ref(false)
const responseToken = ref('')
const familyName = ref('')
const members = ref<{ guest_id: number, guest_name: string, attending: string }[]>([])
const familyTitle = computed(() => /^famiglia\b/i.test(familyName.value) ? familyName.value : `Famiglia ${familyName.value}`)
const familySummary = computed(() => {
  const names = new Intl.ListFormat('it', { style: 'long', type: 'conjunction' }).format(members.value.map((member) => member.guest_name))
  return `${familyTitle.value}${names ? `: ${names}` : ''}${allowPlusOne.value ? ' +1' : ''}`
})
const anyoneAttending = computed(() => byHeadcount.value ? Number(form.count) > 0 : members.value.some((member) => member.attending === 'yes') || addedPeople.value.some((person) => person.attending === 'yes'))
const invitationToken = invitationParams.get('invite') ?? fragmentParams.get('invite') ?? ''
const hasInvitationToken = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(invitationToken)
const invitationState = ref<'loading' | 'ready'>(hasInvitationToken ? 'loading' : 'ready')
const formError = ref('')
const isSubmitting = ref(false)

onMounted(async () => {
  if (!hasInvitationToken) return
  if (!supabase) {
    invitationState.value = 'ready'
    formError.value = 'Il servizio di conferma non è disponibile. Contatta gli sposi.'
    return
  }
  try {
    const { data, error } = await supabase.rpc('get_invitation', { invitation_token: invitationToken })
    if (error) throw error
    if (!data) {
      invitationState.value = 'ready'
      return
    }
    loadedInvitation.value = true
    responseToken.value = invitationToken
    addedPeople.value = []
    byHeadcount.value = data.by_headcount === true
    form.count = data.confirmed_count ?? null
    allowPlusOne.value = data.allow_plus_one === true
    familyName.value = data.family_name ?? ''
    members.value = (data.members ?? []).map((member: { guest_id: number, guest_name: string, attending: boolean | null }) => ({
      guest_id: member.guest_id, guest_name: member.guest_name,
      attending: member.attending === null ? '' : member.attending ? 'yes' : 'no',
    }))
    form.bringCompanion = Boolean(data.plus_one_name)
    form.companionName = data.plus_one_name ?? ''
    form.notes = data.notes ?? ''
    invitationState.value = 'ready'
  } catch {
    invitationState.value = 'ready'
    formError.value = 'Impossibile caricare l’invito. Riprova più tardi.'
  }
})
const status = ref('')
const submitted = ref(false)
const thankYouHeading = ref<HTMLElement>()
const responseForm = ref<HTMLFormElement>()


async function editResponse() {
  submitted.value = false
  status.value = ''
  await nextTick()
  responseForm.value?.querySelector('input')?.focus()
}
const fieldClass = 'block min-h-11 w-full min-w-0 rounded-none border border-olive/50 bg-paper px-3 py-2 text-base font-normal placeholder:text-ink/65 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-olive'
const choiceClass = 'flex min-h-11 cursor-pointer items-center gap-2 border border-line px-3 py-2 has-checked:border-olive has-checked:bg-panel'
const radioClass = 'size-4 shrink-0 accent-olive' 

async function submitPresence() {
  if (submitted.value || isSubmitting.value || invitationState.value !== 'ready') return
  if (!supabase) {
    formError.value = 'Il servizio di conferma non è disponibile. Contatta gli sposi.'
    return
  }
  formError.value = ''
  isSubmitting.value = true
  try {
    const { data, error } = await supabase.rpc('submit_open_response', {
      invitation_token: responseToken.value || null,
      family_name: familyName.value.trim() || addedPeople.value[0]?.name.trim() || '',
      added_people: addedPeople.value.map((person) => ({ guest_name: person.name.trim(), attending: person.attending === 'yes' })),
      confirmed_count: byHeadcount.value ? form.count : null,
      guest_notes: form.notes.trim(),
      companion_name: allowPlusOne.value && anyoneAttending.value && form.bringCompanion ? form.companionName.trim() : null,
      member_responses: byHeadcount.value ? [] : members.value.map((member) => ({ guest_id: member.guest_id, attending: member.attending === 'yes' })),
    })
    if (error) throw error
    if (!data) {
      invitationState.value = 'ready'
      formError.value = 'Questo link di invito non è più valido. Contatta gli sposi.'
      return
    }
    familyName.value = data.family_name
    responseToken.value = data.token
    loadedInvitation.value = true
    members.value = data.members.map((member: { guest_id: number, guest_name: string, attending: boolean }) => ({
      ...member, attending: member.attending ? 'yes' : 'no',
    }))
    addedPeople.value = []
  } catch (cause) {
    const requestError = cause as { code?: string }
    formError.value = byHeadcount.value && requestError.code === '22023'
      ? 'Controlla il numero di persone. Contatta gli sposi se hai bisogno di aiuto.'
      : 'Non siamo riusciti a salvare la risposta. Controlla la connessione e riprova.'
    return
  } finally {
    isSubmitting.value = false
  }
  status.value = 'La tua risposta è stata salvata. Puoi modificarla da questa pagina.'
  submitted.value = true
  nextTick(() => thankYouHeading.value?.focus())
}
</script>

<template>
  <p v-if="invitationState === 'loading'" role="status">Caricamento invito…</p>
  <form v-else ref="responseForm" class="text-left [&_label]:text-sm" @submit.prevent="submitPresence">
    <div v-if="submitted" role="status" class="text-center">
      <h3 ref="thankYouHeading" tabindex="-1" class="font-serif text-4xl">Grazie per la risposta</h3>
      <p class="mt-4">{{ status }}</p>
      <button type="button" class="mt-4 min-h-11 underline" @click="editResponse">Modifica la risposta</button>
    </div>
    <div v-else class="grid gap-4">
      <p v-if="loadedInvitation" class="font-serif text-lg leading-7">{{ familySummary }}</p>
      <label v-if="byHeadcount" class="block">Confermiamo per:
        <input v-model.number="form.count" :class="fieldClass" class="mt-2" type="number" name="confirmed-count" min="0" step="1" required>
        <span class="mt-2 block text-xs leading-5">Indica il numero di persone presenti. Se non potrete esserci, inserisci 0.</span>
      </label>
      <template v-else>
        <fieldset v-for="member in members" :key="member.guest_id" class="min-w-0">
          <legend class="mb-2 text-sm">{{ member.guest_name }} *</legend>
          <div class="grid grid-cols-2 gap-2">
            <label :class="choiceClass"><input v-model="member.attending" :class="radioClass" type="radio" :name="`member-${member.guest_id}`" value="yes" required> Ci sarà</label>
            <label :class="choiceClass"><input v-model="member.attending" :class="radioClass" type="radio" :name="`member-${member.guest_id}`" value="no" required> Non ci sarà</label>
          </div>
        </fieldset>
      </template>
      <template v-if="!byHeadcount">
        <fieldset v-for="(person, index) in addedPeople" :key="person.id" :aria-label="person.name.trim() || 'Nome e cognome'" class="min-w-0">
          <label><span class="sr-only">Nome e cognome *</span><input v-model="person.name" :class="fieldClass" class="mb-2" placeholder="Nome e cognome *" :name="`person-name-${person.id}`" maxlength="160" pattern=".*\S.*" required></label>
          <div class="grid grid-cols-2 gap-2">
            <label :class="choiceClass"><input v-model="person.attending" :class="radioClass" type="radio" :name="`person-${person.id}`" value="yes" required> Ci sarà</label>
            <label :class="choiceClass"><input v-model="person.attending" :class="radioClass" type="radio" :name="`person-${person.id}`" value="no" required> Non ci sarà</label>
          </div>
          <button v-if="loadedInvitation || addedPeople.length > 1" type="button" class="min-h-11 text-sm underline" @click="addedPeople.splice(index, 1)">Rimuovi persona</button>
        </fieldset>
        <button type="button" class="min-h-11 border border-olive px-3 py-2 text-sm" @click="addedPeople.push({ id: nextPersonId++, name: '', attending: '' })">Aggiungi una persona</button>
      </template>
      <div v-if="allowPlusOne && anyoneAttending" class="grid min-w-0 gap-2">
        <label :class="choiceClass"><input v-model="form.bringCompanion" :class="radioClass" type="checkbox"> Aggiungiamo un accompagnatore (+1)</label>
        <label v-if="form.bringCompanion"><span class="mb-1 block">Nome e cognome dell’accompagnatore *</span><input v-model="form.companionName" :class="fieldClass" name="companion" placeholder="Nome e cognome *" maxlength="160" pattern=".*\S.*" required></label>
      </div>
      <div class="min-w-0">
        <label><span class="sr-only">Note (facoltative)</span><textarea :class="fieldClass" class="resize-y" v-model="form.notes" name="notes" rows="2" maxlength="1000" placeholder="Note, allergie o intolleranze (facoltative)" /></label>
      </div>
      <p class="text-[11px] leading-4 text-ink/65">* Campi obbligatori. La risposta sarà salvata per organizzare il matrimonio.</p>
      <p v-if="formError" role="alert" class="text-sm leading-5 text-ink font-bold">{{ formError }}</p>
      <button type="submit" :disabled="isSubmitting" class="rounded-full flex min-h-11 w-full items-center justify-between gap-3 bg-ink px-4 py-2 text-sm text-paper hover:bg-olive">{{ isSubmitting ? 'Invio in corso…' : 'Conferma la risposta' }}<span aria-hidden="true">↗</span></button>
    </div>
  </form>
</template>
