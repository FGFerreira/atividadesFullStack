<script lang="ts">
import { defineComponent } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useRouter, useRoute } from 'vue-router';
import PanelMenu from 'primevue/panelmenu';
import Card from 'primevue/card';
import Button from 'primevue/button';
import Breadcrumb from 'primevue/breadcrumb';

export default defineComponent({
  name: 'AdminLayout',
  components: {
    PanelMenu,
    Card,
    Button,
    Breadcrumb,
  },
  setup() {
    const authStore = useAuthStore();
    const router = useRouter();
    const route = useRoute();
    return { authStore, router, route };
  },
  data() {
    return {
      isDarkMode: false,
    };
  },
  methods: {
    navigateTo(path: string) {
      this.router.push(path);
    },
    toggleDarkMode() {
      this.isDarkMode = !this.isDarkMode;
      document.documentElement.classList.toggle('dark-mode');
    },
    handleLogout() {
      this.authStore.logout();
      this.router.push('/auth');
    },
  },
  computed: {
    menuItems() {
      return [
        {
          label: 'Gestão de Produtos',
          icon: 'pi pi-box',
          command: () => this.navigateTo('/admin/products'),
        },
        {
          label: 'Relatórios de Vendas',
          icon: 'pi pi-chart-bar',
          command: () => this.navigateTo('/admin/reports'),
        },
      ];
    },
    breadcrumbItems() {
      const items = [
        { label: 'Admin', route: '/admin' },
      ];
      if (this.route.meta?.breadcrumb) {
        items.push({ label: this.route.meta.breadcrumb as string, route: this.route.fullPath });
      }
      return items;
    },
    homeBreadcrumb() {
      return { icon: 'pi pi-home', route: '/' };
    },
  },
});
</script>

<template>
  <div class="flex min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white transition-colors">
    <!-- Sidebar -->
    <aside class="w-64 bg-gray-800 dark:bg-gray-950 text-white flex flex-col shrink-0">
      <div class="p-4 border-b border-gray-700">
        <h2 class="text-lg font-bold">Admin Dashboard</h2>
      </div>
      <div class="flex-1 p-2">
        <PanelMenu :model="menuItems" class="bg-transparent border-none text-white" />
      </div>
      <div class="p-4 border-t border-gray-700">
        <div class="flex items-center gap-2 mb-3">
          <i class="pi pi-user text-sm"></i>
          <span class="text-sm">{{ authStore.user?.username }}</span>
        </div>
        <Button
          label="Voltar para Loja"
          icon="pi pi-arrow-left"
          severity="secondary"
          variant="outlined"
          class="w-full text-xs"
          size="small"
          @click="navigateTo('/')"
        />
        <Button
          label="Sair"
          icon="pi pi-sign-out"
          severity="danger"
          variant="outlined"
          class="w-full mt-2 text-xs"
          size="small"
          @click="handleLogout"
        />
      </div>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col">
      <!-- Top Bar -->
      <header class="bg-white dark:bg-gray-800 shadow-sm px-6 py-3 flex items-center justify-between">
        <Breadcrumb :home="homeBreadcrumb" :model="breadcrumbItems" class="bg-transparent" />
        <Button
          :icon="isDarkMode ? 'pi pi-sun' : 'pi pi-moon'"
          @click="toggleDarkMode"
          severity="secondary"
          variant="outlined"
          rounded
          aria-label="Toggle dark mode"
          size="small"
        />
      </header>

      <!-- Content -->
      <main class="flex-1 p-6">
        <router-view />
      </main>
    </div>
  </div>
</template>