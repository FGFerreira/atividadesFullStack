<script lang="ts">
import { defineComponent, type PropType } from 'vue';
import type { Product } from './models/Product.model.ts';
import Card from 'primevue/card';
import Button from 'primevue/button';

export default defineComponent({
  name: 'ProductCard',
  components: {
    Card,
    Button,
  },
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
  <Card class="p-4 shadow-lg rounded-lg">
    <template #title>
      <h3 class="text-lg font-semibold">{{ product.name }}</h3>
    </template>
    <template #content>
      <div class="flex flex-col gap-2">
        <span class="text-sm text-gray-500">{{ product.category.name }}</span>
        <span class="text-xl font-bold text-green-600">R$ {{ product.price.toFixed(2) }}</span>
      </div>
    </template>
    <template #footer>
      <Button
        label="Adicionar ao carrinho"
        class="w-full"
        severity="info"
        @click="$emit('add-to-cart', product, 1)"
      />
    </template>
  </Card>
</template>