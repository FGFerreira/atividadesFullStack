import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { User } from '@/models/User.model'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)

  const isAuthenticated = computed(() => user.value !== null)
  const isAdmin = computed(() => user.value?.role === 'ADMIN')

  function login(username: string, password: string): boolean {
    // Mock authentication
    if (username === 'admin' && password === 'admin') {
      user.value = new User(1, 'admin', 'admin@email.com', 'ADMIN')
      return true
    }
    if (username === 'user' && password === 'user') {
      user.value = new User(2, 'user', 'user@email.com', 'CUSTOMER')
      return true
    }
    return false
  }

  function logout() {
    user.value = null
  }

  return { user, isAuthenticated, isAdmin, login, logout }
})