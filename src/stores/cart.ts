import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { Cart } from '@/models/Cart.model'
import type { Product } from '@/models/Product.model'

export const useCartStore = defineStore('cart', () => {
  const cart = ref<Cart>(new Cart())

  const totalItems = computed(() => cart.value.totalItems)
  const totalPrice = computed(() => cart.value.totalPrice)
  const listItens = computed(() => cart.value.listItens)

  function addItem(product: Product, quantity: number) {
    cart.value.addItem(product, quantity)
  }

  function updateQuantity(productId: number, quantity: number) {
    cart.value.updateQuantity(productId, quantity)
  }

  function removeItem(productId: number) {
    cart.value.removeItem(productId)
  }

  function clearCart() {
    cart.value.clearCart()
  }

  return {
    cart,
    totalItems,
    totalPrice,
    listItens,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  }
})