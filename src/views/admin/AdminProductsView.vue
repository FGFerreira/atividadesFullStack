<script lang="ts">
import { defineComponent } from 'vue';
import { useProductStore } from '@/stores/products';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Card from 'primevue/card';

export default defineComponent({
  name: 'AdminProductsView',
  components: {
    DataTable,
    Column,
    Card,
  },
  setup() {
    const productStore = useProductStore();
    return { productStore };
  },
});
</script>

<template>
  <div>
    <Card>
      <template #title>
        <div class="flex items-center gap-2">
          <i class="pi pi-box"></i>
          <span>Gestão de Produtos</span>
        </div>
      </template>
      <template #content>
        <DataTable
          :value="productStore.products"
          paginator
          :rows="5"
          :rowsPerPageOptions="[5, 10, 20]"
          tableStyle="min-width: 50rem"
          stripedRows
          class="p-datatable-sm"
        >
          <Column field="id" header="ID" sortable style="width: 80px" />
          <Column field="name" header="Nome" sortable />
          <Column field="category.name" header="Categoria" sortable />
          <Column field="price" header="Preço" sortable>
            <template #body="slotProps">
              R$ {{ slotProps.data.price.toFixed(2) }}
            </template>
          </Column>
          <Column header="Ações" style="width: 150px">
            <template #body>
              <div class="flex gap-2">
                <span class="text-sm text-gray-400">Editar / Excluir</span>
              </div>
            </template>
          </Column>
        </DataTable>
      </template>
    </Card>
  </div>
</template>
