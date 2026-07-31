<script lang="ts">
import { defineComponent } from 'vue';
import { useProductStore } from '@/stores/products';
import { useCartStore } from '@/stores/cart';
import ProductCard from '@/ProductCard.vue';

export default defineComponent({
  name: 'HomeView',
  components: {
    ProductCard,
  },
  setup() {
    const productStore = useProductStore();
    const cartStore = useCartStore();
    return { productStore, cartStore };
  },
  methods: {
    handleAddToCart(product: any, quantity: number) {
      this.cartStore.addItem(product, quantity);
    },
  },
});
</script>

<template>
  <div>
    <h2 class="text-xl font-semibold mb-4">Produtos Disponíveis</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      <ProductCard
        v-for="product in productStore.products"
        :key="product.id"
        :product="product"
        @add-to-cart="handleAddToCart"
      />
    </div>
  </div>
</template>
