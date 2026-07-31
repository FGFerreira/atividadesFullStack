import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { User } from '@/models/User.model'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)

  const isAuthenticated = computed(() => user.value !== null && token.value !== null)
  const isAdmin = computed(() => user.value?.role === 'ADMIN')

  async function login(email: string, password: string): Promise<boolean> {
    await delay(1000)
    if (email === 'admin@email.com' && password === 'admin123') {
      user.value = new User(1, 'admin', 'admin@email.com', 'ADMIN')
      token.value = 'mock-token-admin'
      return true
    }
    if (email === 'user@email.com' && password === 'user123') {
      user.value = new User(2, 'user', 'user@email.com', 'CUSTOMER')
      token.value = 'mock-token-user'
      return true
    }
    return false
  }

  async function register(name: string, email: string, password: string): Promise<boolean> {
    await delay(1000)
    user.value = new User(Date.now(), name, email, 'CUSTOMER')
    token.value = 'mock-token-registered'
    return true
  }

  function logout() {
    user.value = null
    token.value = null
  }

  return { user, token, isAuthenticated, isAdmin, login, register, logout }
})