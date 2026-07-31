<script lang="ts">
import { defineComponent } from 'vue';
import { useRouter } from 'vue-router';
import { useCartStore } from '@/stores/cart';
import Card from 'primevue/card';
import Button from 'primevue/button';

export default defineComponent({
  name: 'CheckoutView',
  components: {
    Card,
    Button,
  },
  setup() {
    const router = useRouter();
    const cartStore = useCartStore();
    return { router, cartStore };
  },
  methods: {
    goBack() {
      this.router.push('/');
    },
    finalizePurchase() {
      alert('Compra finalizada com sucesso!');
      this.cartStore.clearCart();
      this.router.push('/');
    },
  },
});
</script>

<template>
  <div>
    <Button
      label="Voltar"
      icon="pi pi-arrow-left"
      severity="secondary"
      variant="text"
      @click="goBack"
      class="mb-4"
    />
    <Card>
      <template #title>
        <h3 class="text-xl font-bold">Finalizar Compra</h3>
      </template>
      <template #content>
        <div v-if="cartStore.listItens.length === 0" class="text-center py-8 text-gray-500">
          <p>Seu carrinho está vazio.</p>
          <Button
            label="Ir para Home"
            icon="pi pi-home"
            severity="info"
            @click="goBack"
            class="mt-4"
          />
        </div>
        <div v-else class="flex flex-col gap-4">
          <div
            v-for="item in cartStore.listItens"
            :key="item.product.id"
            class="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700"
          >
            <div>
              <p class="font-medium">{{ item.product.name }}</p>
              <p class="text-sm text-gray-500">Qtd: {{ item.quantity }}</p>
            </div>
            <p class="font-semibold">R$ {{ (item.product.price * item.quantity).toFixed(2) }}</p>
          </div>
          <div class="flex justify-between text-lg font-bold pt-4">
            <span>Total</span>
            <span class="text-green-600">R$ {{ cartStore.totalPrice.toFixed(2) }}</span>
          </div>
          <Button
            label="Confirmar e Finalizar Compra"
            icon="pi pi-check"
            severity="success"
            class="w-full mt-4"
            @click="finalizePurchase"
          />
        </div>
      </template>
    </Card>
  </div>
</template>
