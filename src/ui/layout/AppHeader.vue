<template>
  <VAppBar color="primary" elevation="0" class="app-header">
    <VContainer class="d-flex align-center">
      <RouterLink to="/" class="logo-link">
        <VAppBarTitle class="text-h5 font-weight-bold">MoneyFlow</VAppBarTitle>
      </RouterLink>
      <VSpacer />
      <nav class="nav-links d-none d-sm-flex">
        <VBtn :to="{ name: 'dashboard' }" variant="text" color="inherit">Дашборд</VBtn>
        <VBtn :to="{ name: 'transactions' }" variant="text" color="inherit">Транзакции</VBtn>
        <VBtn :to="{ name: 'budget' }" variant="text" color="inherit">Бюджет</VBtn>
        <VMenu location="bottom" open-on-hover>
          <template #activator="{ props }">
            <VBtn v-bind="props" variant="text" color="inherit">Развлечения</VBtn>
          </template>
          <VList>
            <VListItem :to="{ name: 'travel' }" title="Путешествия" />
          </VList>
        </VMenu>
      </nav>
      <VBtn
        :icon="settingsStore.settings.darkMode ? 'mdi-weather-sunny' : 'mdi-weather-night'"
        variant="text"
        color="inherit"
        @click="toggleTheme"
      />
      <VMenu location="bottom" class="d-sm-none">
        <template #activator="{ props }">
          <VBtn v-bind="props" icon="mdi-dots-vertical" variant="text" color="inherit" />
        </template>
        <VList>
          <VListItem :to="{ name: 'dashboard' }" title="Дашборд" />
          <VListItem :to="{ name: 'transactions' }" title="Транзакции" />
          <VListItem :to="{ name: 'budget' }" title="Бюджет" />
          <VListItem :to="{ name: 'travel' }" title="Путешествия" />
        </VList>
      </VMenu>
    </VContainer>
  </VAppBar>
</template>

<script setup lang="ts">
import { useSettingsStore } from '@/store'

const settingsStore = useSettingsStore()

function toggleTheme() {
  settingsStore.setDarkMode(!settingsStore.settings.darkMode)
}
</script>

<style scoped>
.logo-link {
  text-decoration: none;
  color: inherit;
}
.nav-links :deep(.v-btn) {
  text-transform: none;
}
</style>
