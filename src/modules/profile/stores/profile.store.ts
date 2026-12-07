import { ref } from 'vue'
import { defineStore } from 'pinia'
import {
  fetchProfileAvatar,
  fetchProfileName,
  fetchShareActivity,
  fetchNotifyCommunity,
  fetchShareLists,
  updateNotifyCommunity,
  updateProfileName,
  updateShareActivity,
  updateShareLists,
} from '../services/profile.service'
import { isValidName, normalizeName } from '../utils/name'

export const useProfileStore = defineStore('profile', () => {
  const name = ref<string | null>(null)
  /** URL da foto do perfil (conta Google). Nulo quando a conta não tem foto. */
  const avatarUrl = ref<string | null>(null)
  const loadedFor = ref<string | null>(null)
  const error = ref('')
  /** Se as listas do membro ficam visíveis para os outros membros (modal do widget). Padrão ligado, como no banco. */
  const shareLists = ref(true)
  /** Se os comentários e curtidas do membro aparecem na timeline da comunidade. Padrão ligado, como no banco. */
  const shareActivity = ref(true)
  /** Se o membro recebe e-mail quando outro membro cria lista ou adiciona obra. Padrão ligado, como no banco. */
  const notifyCommunity = ref(true)

  async function load(userId: string, force = false) {
    if (!force && loadedFor.value === userId) return
    error.value = ''
    try {
      const [profileName, profileAvatar] = await Promise.all([fetchProfileName(userId), fetchProfileAvatar(userId)])
      name.value = profileName
      avatarUrl.value = profileAvatar
      loadedFor.value = userId
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Erro inesperado.'
    }
  }

  async function saveName(userId: string, raw: string) {
    if (!isValidName(raw)) throw new Error('Informe um nome de 1 a 80 caracteres.')
    const clean = normalizeName(raw) as string
    await updateProfileName(userId, clean)
    name.value = clean
    loadedFor.value = userId
  }

  async function loadShareLists(userId: string) {
    shareLists.value = await fetchShareLists(userId)
  }

  /** Em caso de falha o valor anterior é mantido e o erro sobe para a tela. */
  async function saveShareLists(userId: string, share: boolean) {
    await updateShareLists(userId, share)
    shareLists.value = share
  }

  async function loadShareActivity(userId: string) {
    shareActivity.value = await fetchShareActivity(userId)
  }

  /** Em caso de falha o valor anterior é mantido e o erro sobe para a tela. */
  async function saveShareActivity(userId: string, share: boolean) {
    await updateShareActivity(userId, share)
    shareActivity.value = share
  }

  async function loadNotifyCommunity(userId: string) {
    notifyCommunity.value = await fetchNotifyCommunity(userId)
  }

  /** Em caso de falha o valor anterior é mantido e o erro sobe para a tela. */
  async function saveNotifyCommunity(userId: string, notify: boolean) {
    await updateNotifyCommunity(userId, notify)
    notifyCommunity.value = notify
  }

  function reset() {
    name.value = null
    avatarUrl.value = null
    loadedFor.value = null
    error.value = ''
    shareLists.value = true
    shareActivity.value = true
    notifyCommunity.value = true
  }

  return {
    name,
    avatarUrl,
    error,
    shareLists,
    shareActivity,
    notifyCommunity,
    load,
    saveName,
    loadShareLists,
    saveShareLists,
    loadShareActivity,
    saveShareActivity,
    loadNotifyCommunity,
    saveNotifyCommunity,
    reset,
  }
})
