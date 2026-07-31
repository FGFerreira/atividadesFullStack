<script lang="ts">
import { computed, reactive } from 'vue';
import { defineComponent } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useVuelidate } from '@vuelidate/core';
import { required, email, minLength, helpers } from '@vuelidate/validators';
import { useAuthStore } from '@/stores/auth';
import { useToast } from 'primevue/usetoast';
import Card from 'primevue/card';
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Button from 'primevue/button';
import Toast from 'primevue/toast';

export default defineComponent({
  name: 'AuthView',
  components: {
    Card,
    Tabs,
    TabList,
    Tab,
    TabPanels,
    TabPanel,
    InputText,
    Password,
    Button,
    Toast,
  },
  setup() {
    const router = useRouter();
    const route = useRoute();
    const authStore = useAuthStore();
    const toast = useToast();

    const state = reactive({
      loginEmail: '',
      loginPassword: '',
      registerName: '',
      registerEmail: '',
      registerPassword: '',
      registerConfirmPassword: '',
    });

    const loading = reactive({ login: false, register: false });

    const rules = computed(() => ({
      loginEmail: { required: helpers.withMessage('E-mail é obrigatório', required), email: helpers.withMessage('E-mail inválido', email) },
      loginPassword: { required: helpers.withMessage('Senha é obrigatória', required) },
      registerName: { required: helpers.withMessage('Nome é obrigatório', required) },
      registerEmail: { required: helpers.withMessage('E-mail é obrigatório', required), email: helpers.withMessage('E-mail inválido', email) },
      registerPassword: { required: helpers.withMessage('Senha é obrigatória', required), minLength: helpers.withMessage('A senha deve ter no mínimo 6 caracteres', minLength(6)) },
      registerConfirmPassword: {
        required: helpers.withMessage('Confirmação de senha é obrigatória', required),
        sameAs: helpers.withMessage('As senhas não coincidem', (value: string) => value === state.registerPassword),
      },
    }));

    const v$ = useVuelidate(rules, state, { $autoDirty: true });

    const redirectAfterLogin = () => {
      const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/';
      router.push(redirect);
    };

    const handleLogin = async () => {
      v$.value.loginEmail.$touch();
      v$.value.loginPassword.$touch();
      if (v$.value.loginEmail.$invalid || v$.value.loginPassword.$invalid) return;
      loading.login = true;
      const success = await authStore.login(state.loginEmail, state.loginPassword);
      loading.login = false;
      if (success) {
        toast.add({ severity: 'success', summary: 'Login realizado!', life: 3000 });
        redirectAfterLogin();
      } else {
        toast.add({ severity: 'error', summary: 'Credenciais inválidas', life: 3000 });
      }
    };

    const handleRegister = async () => {
      v$.value.registerName.$touch();
      v$.value.registerEmail.$touch();
      v$.value.registerPassword.$touch();
      v$.value.registerConfirmPassword.$touch();
      if (
        v$.value.registerName.$invalid ||
        v$.value.registerEmail.$invalid ||
        v$.value.registerPassword.$invalid ||
        v$.value.registerConfirmPassword.$invalid
      ) {
        return;
      }
      loading.register = true;
      await authStore.register(state.registerName, state.registerEmail, state.registerPassword);
      loading.register = false;
      toast.add({ severity: 'success', summary: 'Conta criada com sucesso!', life: 3000 });
      router.push('/');
    };

    return { state, rules, v$, loading, handleLogin, handleRegister };
  },
});
</script>

<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
    <Toast />
    <Card class="w-full max-w-md">
      <template #title>
        <div class="text-center">
          <h2 class="text-2xl font-bold">Bem-vindo</h2>
          <p class="text-sm text-gray-500 mt-1">Acesse sua conta ou crie uma nova</p>
        </div>
      </template>
      <template #content>
        <Tabs value="0" class="w-full">
          <TabList>
            <Tab value="0">Login</Tab>
            <Tab value="1">Criar Conta</Tab>
          </TabList>
          <TabPanels>
            <!-- Login -->
            <TabPanel value="0">
              <div class="flex flex-col gap-4 py-4">
                <div>
                  <label for="login-email" class="block text-sm font-medium mb-1">E-mail</label>
                  <InputText
                    id="login-email"
                    v-model="state.loginEmail"
                    class="w-full"
                    :invalid="v$.loginEmail.$invalid && v$.loginEmail.$dirty"
                    placeholder="exemplo@email.com"
                  />
                  <div v-if="v$.loginEmail.$invalid && v$.loginEmail.$dirty" class="mt-1 text-sm text-red-500">
                    {{ v$.loginEmail.$errors[0]?.$message }}
                  </div>
                </div>
                <div>
                  <label for="login-password" class="block text-sm font-medium mb-1">Senha</label>
                  <Password
                    id="login-password"
                    v-model="state.loginPassword"
                    class="w-full"
                    :invalid="v$.loginPassword.$invalid && v$.loginPassword.$dirty"
                    :inputClass="'w-full'"
                    toggleMask
                    :feedback="false"
                    placeholder="Digite sua senha"
                  />
                  <div v-if="v$.loginPassword.$invalid && v$.loginPassword.$dirty" class="mt-1 text-sm text-red-500">
                    {{ v$.loginPassword.$errors[0]?.$message }}
                  </div>
                </div>
                <Button
                  label="Entrar"
                  icon="pi pi-sign-in"
                  class="w-full mt-2"
                  :loading="loading.login"
                  :disabled="v$.loginEmail.$invalid || v$.loginPassword.$invalid"
                  @click="handleLogin"
                />
                <div class="text-xs text-gray-400 text-center">
                  <p>Credenciais de teste:</p>
                  <p>Admin: admin@email.com / admin123</p>
                  <p>Usuário: user@email.com / user123</p>
                </div>
              </div>
            </TabPanel>

            <!-- Registro -->
            <TabPanel value="1">
              <div class="flex flex-col gap-4 py-4">
                <div>
                  <label for="register-name" class="block text-sm font-medium mb-1">Nome</label>
                  <InputText
                    id="register-name"
                    v-model="state.registerName"
                    class="w-full"
                    :invalid="v$.registerName.$invalid && v$.registerName.$dirty"
                    placeholder="Seu nome"
                  />
                  <div v-if="v$.registerName.$invalid && v$.registerName.$dirty" class="mt-1 text-sm text-red-500">
                    {{ v$.registerName.$errors[0]?.$message }}
                  </div>
                </div>
                <div>
                  <label for="register-email" class="block text-sm font-medium mb-1">E-mail</label>
                  <InputText
                    id="register-email"
                    v-model="state.registerEmail"
                    class="w-full"
                    :invalid="v$.registerEmail.$invalid && v$.registerEmail.$dirty"
                    placeholder="exemplo@email.com"
                  />
                  <div v-if="v$.registerEmail.$invalid && v$.registerEmail.$dirty" class="mt-1 text-sm text-red-500">
                    {{ v$.registerEmail.$errors[0]?.$message }}
                  </div>
                </div>
                <div>
                  <label for="register-password" class="block text-sm font-medium mb-1">Senha</label>
                  <Password
                    id="register-password"
                    v-model="state.registerPassword"
                    class="w-full"
                    :invalid="v$.registerPassword.$invalid && v$.registerPassword.$dirty"
                    :inputClass="'w-full'"
                    toggleMask
                    :feedback="false"
                    placeholder="Mínimo de 6 caracteres"
                  />
                  <div v-if="v$.registerPassword.$invalid && v$.registerPassword.$dirty" class="mt-1 text-sm text-red-500">
                    {{ v$.registerPassword.$errors[0]?.$message }}
                  </div>
                </div>
                <div>
                  <label for="register-confirm-password" class="block text-sm font-medium mb-1">Confirmar Senha</label>
                  <Password
                    id="register-confirm-password"
                    v-model="state.registerConfirmPassword"
                    class="w-full"
                    :invalid="v$.registerConfirmPassword.$invalid && v$.registerConfirmPassword.$dirty"
                    :inputClass="'w-full'"
                    toggleMask
                    :feedback="false"
                    placeholder="Mínimo de 6 caracteres"
                  />
                  <div v-if="v$.registerConfirmPassword.$invalid && v$.registerConfirmPassword.$dirty" class="mt-1 text-sm text-red-500">
                    {{ v$.registerConfirmPassword.$errors[0]?.$message }}
                  </div>
                </div>
                <Button
                  label="Criar Conta"
                  icon="pi pi-user-plus"
                  class="w-full mt-2"
                  :loading="loading.register"
                  :disabled="v$.registerName.$invalid || v$.registerEmail.$invalid || v$.registerPassword.$invalid || v$.registerConfirmPassword.$invalid"
                  @click="handleRegister"
                />
              </div>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </template>
    </Card>
  </div>
</template>