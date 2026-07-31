<script lang="ts">
import { defineComponent } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useProductStore } from '@/stores/products';
import { useCartStore } from '@/stores/cart';
import Card from 'primevue/card';
import Button from 'primevue/button';

export default defineComponent({
  name: 'ProductDetailView',
  components: {
    Card,
    Button,
  },
  setup() {
    const route = useRoute();
    const router = useRouter();
    const productStore = useProductStore();
    const cartStore = useCartStore();
    return { route, router, productStore, cartStore };
  },
  computed: {
    product() {
      const id = Number(this.route.params.id);
      return this.productStore.getProductById(id);
    },
  },
  methods: {
    addToCart() {
      if (this.product) {
        this.cartStore.addItem(this.product, 1);
      }
    },
    goBack() {
      this.router.push('/');
    },
  },
});
</script>

<template>
  <div>
    <Button
      label="Voltar para Home"
      icon="pi pi-arrow-left"
      severity="secondary"
      variant="text"
      @click="goBack"
      class="mb-4"
    />
    <div v-if="product">
      <Card>
        <template #title>
          <h3 class="text-2xl font-bold">{{ product.name }}</h3>
        </template>
        <template #content>
          <div class="flex flex-col gap-4">
            <div class="text-sm text-gray-500">
              <span class="font-semibold">Categoria:</span> {{ product.category.name }}
            </div>
            <div class="text-3xl font-bold text-green-600">
              R$ {{ product.price.toFixed(2) }}
            </div>
            <p class="text-gray-600 dark:text-gray-300">
              Descrição detalhada do produto {{ product.name }}. Este é um produto de alta qualidade da categoria {{ product.category.name }}.
            </p>
          </div>
        </template>
        <template #footer>
          <div class="flex gap-3">
            <Button
              label="Adicionar ao carrinho"
              icon="pi pi-shopping-cart"
              severity="info"
              @click="addToCart"
            />
            <Button
              label="Continuar Comprando"
              severity="secondary"
              variant="outlined"
              @click="goBack"
            />
          </div>
        </template>
      </Card>
    </div>
    <div v-else>
      <Card>
        <template #content>
          <p class="text-center text-gray-500">Produto não encontrado.</p>
        </template>
      </Card>
    </div>
  </div>
</template>
