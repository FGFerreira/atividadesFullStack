<script lang="ts">
import { defineComponent } from 'vue';
import ProductCard from './ProductCard.vue';
import { Cart } from './models/Cart.model.ts';
import type { Product } from './models/Product.model.ts';
import Card from 'primevue/card';
import Button from 'primevue/button';
import DataView from 'primevue/dataview';
import InputNumber from 'primevue/inputnumber';
import ConfirmDialog from 'primevue/confirmdialog';

export default defineComponent({
  name: 'App',
  components: {
    ProductCard,
    Card,
    Button,
    DataView,
    InputNumber,
    ConfirmDialog,
  },
  data() {
    return {
      products: [
        { id: 1, name: 'Cellphone', price: 1000.0, category: { id: 1, name: 'Tech' } },
        { id: 2, name: 'Headphone', price: 200.0, category: { id: 1, name: 'Tech' } },
      ] as Product[],
      cart: new Cart(),
      isDarkMode: false,
    };
  },
  methods: {
    handleAddToCart(product: Product, quantity: number) {
      this.cart.addItem(product, quantity);
    },
    updateQuantity(productId: number, quantity: number) {
      this.cart.updateQuantity(productId, quantity);
    },
    handleRemoveItem(productId: number) {
      this.cart.removeItem(productId);
    },
    clearCart() {
      this.cart.clearCart();
    },
    confirmClearCart() {
      this.$confirm.require({
        message: 'Deseja realmente remover todos os itens do carrinho?',
        header: 'Confirmação',
        icon: 'pi pi-exclamation-triangle',
        rejectLabel: 'Cancelar',
        acceptLabel: 'Sim, limpar',
        accept: () => {
          this.clearCart();
        },
        reject: () => {
          // do nothing
        },
      });
    },
    toggleDarkMode() {
      this.isDarkMode = !this.isDarkMode;
      document.documentElement.classList.toggle('dark-mode');
    },
  },
});
</script>

<template>
  <div id="app" class="p-5 font-sans min-h-screen bg-white dark:bg-gray-900 dark:text-white transition-colors">
    <header class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold">Vue E-commerce</h1>
      <Button
        :icon="isDarkMode ? 'pi pi-sun' : 'pi pi-moon'"
        @click="toggleDarkMode"
        severity="secondary"
        variant="outlined"
        rounded
        aria-label="Toggle dark mode"
      />
    </header>

    <main class="flex flex-col lg:flex-row gap-6 lg:gap-10">
      <!-- Products List -->
      <section class="w-full lg:flex-1">
        <h2 class="text-xl font-semibold mb-4">Produtos Disponíveis</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <ProductCard
            v-for="product in products"
            :key="product.id"
            :product="product"
            @add-to-cart="handleAddToCart"
          />
        </div>
      </section>

      <!-- Cart -->
      <aside class="w-full lg:w-[350px]">
        <Card>
          <template #title>
            <div class="flex items-center justify-between">
              <span>Carrinho de Compras</span>
              <span class="text-sm font-normal text-gray-500 dark:text-gray-400">
                {{ cart.totalItems }} {{ cart.totalItems === 1 ? 'item' : 'itens' }}
              </span>
            </div>
          </template>
          <template #content>
            <!-- Empty State -->
            <div v-if="cart.listItens.length === 0" class="text-center py-8 text-gray-500 dark:text-gray-400">
              <p>Seu carrinho está vazio.</p>
              <p class="text-sm mt-2">Adicione produtos para começar.</p>
            </div>

            <!-- Cart Items with DataView -->
            <DataView
              v-else
              :value="cart.listItens"
              layout="list"
            >
              <template #list="slotProps">
                <div
                  v-for="item in slotProps.items"
                  :key="item.product.id"
                  class="flex items-center gap-3 py-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0"
                >
                  <div class="flex-1 min-w-0">
                    <p class="font-medium truncate">{{ item.product.name }}</p>
                    <p class="text-sm text-gray-500 dark:text-gray-400">
                      R$ {{ item.product.price.toFixed(2) }}
                    </p>
                  </div>
                  <div class="flex items-center gap-2">
                    <InputNumber
                      :modelValue="item.quantity"
                      @update:modelValue="(val: number) => updateQuantity(item.product.id, val)"
                      :min="1"
                      :max="99"
                      showButtons
                      buttonLayout="horizontal"
                      class="w-32"
                      :inputStyle="{ width: '3rem', textAlign: 'center' }"
                    >
                      <template #incrementbuttonicon>
                        <span>+</span>
                      </template>
                      <template #decrementbuttonicon>
                        <span>-</span>
                      </template>
                    </InputNumber>
                  </div>
                  <div class="text-right min-w-[80px]">
                    <p class="font-semibold">R$ {{ (item.product.price * item.quantity).toFixed(2) }}</p>
                  </div>
                  <Button
                    icon="pi pi-trash"
                    severity="danger"
                    variant="text"
                    rounded
                    @click="handleRemoveItem(item.product.id)"
                    aria-label="Remover item"
                  />
                </div>
              </template>
            </DataView>
          </template>
          <template #footer v-if="cart.listItens.length > 0">
            <div class="flex flex-col gap-3">
              <div class="flex justify-between text-sm">
                <span>Total de Itens:</span>
                <span class="font-semibold">{{ cart.totalItems }}</span>
              </div>
              <div class="flex justify-between text-lg font-bold">
                <span>Preço Final:</span>
                <span class="text-green-600">R$ {{ cart.totalPrice.toFixed(2) }}</span>
              </div>
              <Button
                label="Limpar Carrinho"
                severity="danger"
                variant="outlined"
                class="w-full mt-2"
                @click="confirmClearCart"
              />
            </div>
          </template>
        </Card>
      </aside>
    </main>

    <ConfirmDialog />
  </div>
</template>