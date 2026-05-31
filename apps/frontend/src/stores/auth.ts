import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { UserRole, type User } from '@audio-ecommerce/shared'
import { api } from '@/services/api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(localStorage.getItem('access_token'))

  const isLoggedIn = computed(() => !!token.value && !!user.value)
  const isAdmin = computed(() => user.value?.role === UserRole.ADMIN)

  async function fetchMe() {
    if (!token.value) return
    try {
      const { data } = await api.get<User>('/auth/me')
      user.value = data
    } catch {
      logout()
    }
  }

  async function login(email: string, password: string) {
    const { data } = await api.post<{ access_token: string; user: User }>('/auth/login', {
      email,
      password,
    })
    token.value = data.access_token
    user.value = data.user
    localStorage.setItem('access_token', data.access_token)
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('access_token')
  }

  return { user, token, isLoggedIn, isAdmin, fetchMe, login, logout }
})
