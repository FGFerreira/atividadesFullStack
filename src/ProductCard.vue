<script lang="ts">
import { defineComponent, type PropType } from 'vue';
import type { Product } from './models/Product.model.ts';

export default defineComponent({
  name: 'ProductCard',
  props: {
    product: {
      type: Object as PropType<Product>,
      required: true,
    },
  },
  emits: ['add-to-cart'],
});
</script>

<template>
  <div class="product-card">
    <h3>{{ product.name }}</h3>
    <div class="info">
      <span class="category">{{ product.category.title }} </span>
      <span class="price">R$ {{ product.price.toFixed(2) }}</span>
    </div>
    <button @click="$emit('add-to-cart', product, 1)">Adicionar ao carrinho</button>
  </div>
</template>

<style scoped>
.product-card {
  border: 1px solid #ccc;
  padding: 16px;
  border-radius: 8px;
  width: 200px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  background-color: #fff;
}
.category { font-size: 0.8em; color: #7f8c8d; }
</style>