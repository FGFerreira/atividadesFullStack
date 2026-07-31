import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Product } from '@/models/Product.model'

export const useProductStore = defineStore('products', () => {
  const products = ref<Product[]>([
    { id: 1, name: 'Cellphone', price: 1000.0, category: { id: 1, name: 'Tech' } },
    { id: 2, name: 'Headphone', price: 200.0, category: { id: 1, name: 'Tech' } },
    { id: 3, name: 'Laptop', price: 3500.0, category: { id: 1, name: 'Tech' } },
    { id: 4, name: 'Mouse', price: 80.0, category: { id: 1, name: 'Tech' } },
    { id: 5, name: 'Keyboard', price: 150.0, category: { id: 1, name: 'Tech' } },
    { id: 6, name: 'Monitor', price: 1200.0, category: { id: 1, name: 'Tech' } },
  ])

  function getProductById(id: number): Product | undefined {
    return products.value.find(p => p.id === id)
  }

  return { products, getProductById }
})