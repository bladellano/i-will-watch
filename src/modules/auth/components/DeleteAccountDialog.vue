<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import { DELETE_CONFIRMATION, isDeleteConfirmed } from '../utils/account'

const props = defineProps<{
  open: boolean
  /** Contas com senha precisam informá-la; contas só com Google, não. */
  needsPassword: boolean
  busy: boolean
  error: string
}>()
const emit = defineEmits<{ confirm: [password: string | undefined]; cancel: [] }>()

const dialog = ref<HTMLDialogElement | null>(null)
const typed = ref('')
const password = ref('')
const titleId = useId()
const phraseId = useId()
const passwordId = useId()

const canConfirm = computed(
  () => !props.busy && isDeleteConfirmed(typed.value) && (!props.needsPassword || password.value !== ''),
)

watch(
  () => props.open,
  (open) => {
    const el = dialog.value
    if (!el) return
    if (open && !el.open) {
      typed.value = ''
      password.value = ''
      el.showModal()
    }
    if (!open && el.open) el.close()
  },
  { flush: 'post' },
)

function onCancel() {
  if (!props.busy) emit('cancel')
}

function onSubmit() {
  if (!canConfirm.value) return
  emit('confirm', props.needsPassword ? password.value : undefined)
}
</script>

<template>
  <dialog
    ref="dialog"
    :aria-labelledby="titleId"
    class="m-auto w-full max-w-sm rounded-2xl border border-slate-700 bg-slate-900 p-6 text-slate-100 backdrop:bg-black/60"
    @cancel.prevent="onCancel"
  >
    <form novalidate @submit.prevent="onSubmit">
      <h3 :id="titleId" class="text-lg font-semibold">Excluir conta permanentemente</h3>
      <p class="mt-2 text-sm text-slate-300">
        Suas listas, obras salvas, observações, curtidas e capturas serão apagadas e não poderão ser recuperadas. Você
        não precisa de acesso ao e-mail da conta para confirmar.
      </p>

      <div v-if="props.needsPassword" class="mt-4">
        <label :for="passwordId" class="mb-1 block text-sm text-slate-300">Sua senha</label>
        <input
          :id="passwordId"
          v-model="password"
          type="password"
          autocomplete="current-password"
          class="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-red-400"
        />
      </div>

      <div class="mt-4">
        <label :for="phraseId" class="mb-1 block text-sm text-slate-300">
          Digite <strong class="font-semibold text-red-300">{{ DELETE_CONFIRMATION }}</strong> para confirmar
        </label>
        <input
          :id="phraseId"
          v-model="typed"
          type="text"
          autocomplete="off"
          autocapitalize="characters"
          spellcheck="false"
          class="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-red-400"
        />
      </div>

      <p v-if="props.error" role="alert" class="mt-3 text-sm text-red-400">{{ props.error }}</p>

      <div class="mt-5 flex justify-end gap-2">
        <button
          type="button"
          :disabled="props.busy"
          class="rounded-lg border border-slate-700 px-3 py-2 text-sm hover:bg-slate-800 disabled:opacity-50"
          @click="onCancel"
        >
          Cancelar
        </button>
        <button
          type="submit"
          :disabled="!canConfirm"
          class="rounded-lg bg-red-500 px-3 py-2 text-sm font-medium text-white hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {{ props.busy ? 'Excluindo…' : 'Excluir minha conta' }}
        </button>
      </div>
    </form>
  </dialog>
</template>
