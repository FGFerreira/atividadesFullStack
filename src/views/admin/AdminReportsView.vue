<script lang="ts">
import { defineComponent } from 'vue';
import Card from 'primevue/card';
import { useProductStore } from '@/stores/products';

export default defineComponent({
  name: 'AdminReportsView',
  components: {
    Card,
  },
  setup() {
    const productStore = useProductStore();
    return { productStore };
  },
  computed: {
    totalProducts() {
      return this.productStore.products.length;
    },
    averagePrice() {
      const total = this.productStore.products.reduce((sum, p) => sum + p.price, 0);
      return total / this.totalProducts || 0;
    },
    mostExpensive() {
      return Math.max(...this.productStore.products.map(p => p.price));
    },
    cheapest() {
      return Math.min(...this.productStore.products.map(p => p.price));
    },
  },
});
</script>

<template>
  <div>
    <Card>
      <template #title>
        <div class="flex items-center gap-2">
          <i class="pi pi-chart-bar"></i>
          <span>Relatórios de Vendas</span>
        </div>
      </template>
      <template #content>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <template #content>
              <div class="text-center">
                <i class="pi pi-box text-3xl text-blue-500 mb-2"></i>
                <p class="text-sm text-gray-500">Total de Produtos</p>
                <p class="text-2xl font-bold">{{ totalProducts }}</p>
              </div>
            </template>
          </Card>
          <Card>
            <template #content>
              <div class="text-center">
                <i class="pi pi-dollar text-3xl text-green-500 mb-2"></i>
                <p class="text-sm text-gray-500">Preço Médio</p>
                <p class="text-2xl font-bold">R$ {{ averagePrice.toFixed(2) }}</p>
              </div>
            </template>
          </Card>
          <Card>
            <template #content>
              <div class="text-center">
                <i class="pi pi-arrow-up text-3xl text-red-500 mb-2"></i>
                <p class="text-sm text-gray-500">Mais Caro</p>
                <p class="text-2xl font-bold">R$ {{ mostExpensive.toFixed(2) }}</p>
              </div>
            </template>
          </Card>
          <Card>
            <template #content>
              <div class="text-center">
                <i class="pi pi-arrow-down text-3xl text-yellow-500 mb-2"></i>
                <p class="text-sm text-gray-500">Mais Barato</p>
                <p class="text-2xl font-bold">R$ {{ cheapest.toFixed(2) }}</p>
              </div>
            </template>
          </Card>
        </div>
      </template>
    </Card>
  </div>
</template>
