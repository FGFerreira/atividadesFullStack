<script lang="ts">
import { defineComponent } from 'vue';
import ProductCard from './ProductCard.vue';
import { Cart } from './models/Cart.model.ts';
import type { Product } from './models/Product.model.ts';

export default defineComponent({
  name: 'App',
  components: {
    ProductCard,
  },
  data() {
    return {
      // Simulated products
      products: [
        { id: 1, name: 'Cellphone', price: 1000.0, category: { id: 1, title: 'Tech' } },
        { id: 2, name: 'Headphone', price: 200.0, category: { id: 1, title: 'Tech' } },
      ] as Product[],
      
      cart: new Cart(),
    };
  },
  methods: {
    handleAddToCart(product: Product, quantity: number) {
      this.cart.addItem(product, quantity);
    }
  },
});
</script>

<template>
  <div id="app">
    <header>
      <h1>Vue E-commerce</h1>
    </header>

    <main>
      <!-- Products List -->
      <section class="products-section">
        <h2>Produtos Disponíveis</h2>
        <div class="products-grid">
          <ProductCard
            v-for="product in products"
            :key="product.id"
            :product="product"
            @add-to-cart="handleAddToCart"
          />
        </div>
      </section>

      <!-- Cart -->
      <aside class="cart-section">
        <h2>Carrinho de Compras</h2>
        
        <div class="cart-summary" v-if="cart.totalItems > 0">
          <p><strong>Total de Itens:</strong> {{ cart.totalItems }}</p>
          <p><strong>Preço Final:</strong> R$ {{ cart.totalPrice.toFixed(2) }}</p>
        </div>

        <p v-else>Seu carrinho está vazio.</p>
  
     </aside>
    </main>
  </div>
</template>

<style>
#app { font-family: Avenir, Helvetica, Arial, sans-serif; padding: 20px; }
main { display: flex; gap: 40px; }
.products-grid { display: flex; flex-wrap: wrap; gap: 20px; }
.cart-section { min-width: 300px; padding: 20px; background: #f4f4f4; border-radius: 8px; height: fit-content; }
.cart-list ul { list-style: none; padding: 0; }
.cart-list li { display: flex; justify-content: space-between; margin-bottom: 10px; border-bottom: 1px solid #ddd; padding-bottom: 5px; }
.cart-actions button { margin-left: 5px; cursor: pointer; }
.btn-delete { background: none; border: none; }
</style>