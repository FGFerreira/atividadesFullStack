<script lang="ts">
import { defineComponent, watch } from 'vue';
import { useCartStore } from '@/stores/cart';
import { useAuthStore } from '@/stores/auth';
import { useRoute, useRouter } from 'vue-router';
import Menubar from 'primevue/menubar';
import Card from 'primevue/card';
import Button from 'primevue/button';
import DataView from 'primevue/dataview';
import InputNumber from 'primevue/inputnumber';
import ConfirmDialog from 'primevue/confirmdialog';
import Dialog from 'primevue/dialog';
import InputText from 'primevue/inputtext';

export default defineComponent({
  name: 'ConsumerLayout',
  components: {
    Menubar,
    Card,
    Button,
    DataView,
    InputNumber,
    ConfirmDialog,
    Dialog,
    InputText,
  },
  setup() {
    const cartStore = useCartStore();
    const authStore = useAuthStore();
    const route = useRoute();
    const router = useRouter();
    return { cartStore, authStore, route, router };
  },
  data() {
    return {
      isDarkMode: false,
      showLoginDialog: false,
      loginUsername: '',
      loginPassword: '',
      loginError: false,
      loginRequiredForCheckout: false,
    };
  },
  mounted() {
    watch(
      () => this.route.query.login,
      (login) => {
        if (login === 'required') {
          this.loginRequiredForCheckout = true;
          this.showLoginDialog = true;
          this.router.replace({ query: {} });
        }
      },
      { immediate: true }
    );
  },
  methods: {
    navigateTo(route: string) {
      this.$router.push(route);
    },
    goToCheckout() {
      if (this.authStore.isAuthenticated) {
        this.$router.push('/checkout');
      } else {
        this.loginRequiredForCheckout = true;
        this.showLoginDialog = true;
      }
    },
    toggleDarkMode() {
      this.isDarkMode = !this.isDarkMode;
      document.documentElement.classList.toggle('dark-mode');
    },
    updateQuantity(productId: number, quantity: number) {
      this.cartStore.updateQuantity(productId, quantity);
    },
    handleRemoveItem(productId: number) {
      this.cartStore.removeItem(productId);
    },
    confirmClearCart() {
      this.$confirm.require({
        message: 'Deseja realmente remover todos os itens do carrinho?',
        header: 'Confirmação',
        icon: 'pi pi-exclamation-triangle',
        rejectLabel: 'Cancelar',
        acceptLabel: 'Sim, limpar',
        accept: () => {
          this.cartStore.clearCart();
        },
        reject: () => {
          // do nothing
        },
      });
    },
    handleLogin() {
      this.loginError = false;
      const success = this.authStore.login(this.loginUsername, this.loginPassword);
      if (success) {
        this.showLoginDialog = false;
        this.loginUsername = '';
        this.loginPassword = '';
        if (this.loginRequiredForCheckout) {
          this.loginRequiredForCheckout = false;
          this.router.push('/checkout');
        }
      } else {
        this.loginError = true;
      }
    },
    handleLogout() {
      this.authStore.logout();
    },
    openLoginDialog() {
      this.showLoginDialog = true;
      this.loginError = false;
      this.loginRequiredForCheckout = false;
    },
  },
  computed: {
    menuItems() {
      return [
        {
          label: 'Home',
          icon: 'pi pi-home',
          command: () => this.navigateTo('/'),
        },
        {
          label: 'Carrinho',
          icon: 'pi pi-shopping-cart',
          command: () => this.goToCheckout(),
        },
        {
          label: 'Admin',
          icon: 'pi pi-shield',
          command: () => this.navigateTo('/admin'),
          visible: this.authStore.isAdmin,
        },
      ];
    },
  },
});
</script>

<template>
  <div id="app" class="p-5 font-sans min-h-screen bg-white dark:bg-gray-900 dark:text-white transition-colors">
    <header class="mb-6">
      <div class="flex items-center justify-between mb-4">
        <h1 class="text-2xl font-bold">Vue E-commerce</h1>
        <div class="flex items-center gap-3">
          <template v-if="authStore.isAuthenticated">
            <span class="text-sm text-gray-500 dark:text-gray-400">
              {{ authStore.user?.username }} ({{ authStore.user?.role }})
            </span>
            <Button
              label="Sair"
              icon="pi pi-sign-out"
              severity="secondary"
              variant="outlined"
              size="small"
              @click="handleLogout"
            />
          </template>
          <template v-else>
            <Button
              label="Entrar"
              icon="pi pi-sign-in"
              severity="secondary"
              variant="outlined"
              size="small"
              @click="openLoginDialog"
            />
          </template>
          <Button
            :icon="isDarkMode ? 'pi pi-sun' : 'pi pi-moon'"
            @click="toggleDarkMode"
            severity="secondary"
            variant="outlined"
            rounded
            aria-label="Toggle dark mode"
          />
        </div>
      </div>
      <Menubar :model="menuItems" />
    </header>

    <main class="flex flex-col lg:flex-row gap-6 lg:gap-10">
      <!-- Main Content (Router View) -->
      <section class="w-full lg:flex-1">
        <router-view />
      </section>

      <!-- Cart Sidebar -->
      <aside class="w-full lg:w-[350px]">
        <Card>
          <template #title>
            <div class="flex items-center justify-between">
              <span>Carrinho de Compras</span>
              <span class="text-sm font-normal text-gray-500 dark:text-gray-400">
                {{ cartStore.totalItems }} {{ cartStore.totalItems === 1 ? 'item' : 'itens' }}
              </span>
            </div>
          </template>
          <template #content>
            <!-- Empty State -->
            <div v-if="cartStore.listItens.length === 0" class="text-center py-8 text-gray-500 dark:text-gray-400">
              <p>Seu carrinho está vazio.</p>
              <p class="text-sm mt-2">Adicione produtos para começar.</p>
            </div>

            <!-- Cart Items with DataView -->
            <DataView
              v-else
              :value="cartStore.listItens"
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
          <template #footer v-if="cartStore.listItens.length > 0">
            <div class="flex flex-col gap-3">
              <div class="flex justify-between text-sm">
                <span>Total de Itens:</span>
                <span class="font-semibold">{{ cartStore.totalItems }}</span>
              </div>
              <div class="flex justify-between text-lg font-bold">
                <span>Preço Final:</span>
                <span class="text-green-600">R$ {{ cartStore.totalPrice.toFixed(2) }}</span>
              </div>
              <Button
                label="Limpar Carrinho"
                severity="danger"
                variant="outlined"
                class="w-full mt-2"
                @click="confirmClearCart"
              />
              <Button
                label="Finalizar Compra"
                severity="success"
                class="w-full"
                @click="goToCheckout"
              />
            </div>
          </template>
        </Card>
      </aside>
    </main>

    <ConfirmDialog />

    <!-- Login Dialog -->
    <Dialog
      v-model:visible="showLoginDialog"
      header="Login"
      :modal="true"
      :closable="true"
      class="w-full sm:w-[400px]"
    >
      <div class="flex flex-col gap-4 p-4">
        <div>
          <label for="username" class="block text-sm font-medium mb-1">Usuário</label>
          <InputText
            id="username"
            v-model="loginUsername"
            placeholder="admin ou user"
            class="w-full"
          />
        </div>
        <div>
          <label for="password" class="block text-sm font-medium mb-1">Senha</label>
          <InputText
            id="password"
            v-model="loginPassword"
            type="password"
            placeholder="admin ou user"
            class="w-full"
          />
        </div>
        <div v-if="loginError" class="text-red-500 text-sm">
          Usuário ou senha inválidos.
        </div>
        <div class="text-xs text-gray-400">
          <p>Credenciais de teste:</p>
          <p>Admin: admin / admin</p>
          <p>Usuário: user / user</p>
        </div>
        <Button label="Entrar" @click="handleLogin" class="w-full" />
      </div>
    </Dialog>
  </div>
</template>
