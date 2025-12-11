<template>
  <v-app>
    <!-- Top App Bar - Coffee Shop Style -->
    <v-app-bar :elevation="1" color="coffee-brown">
      <template #prepend>
        <v-btn icon @click="drawer = !drawer" variant="text" class="menu-btn">
          <v-icon icon="mdi-menu" color="cream" size="28" />
        </v-btn>
      </template>

      <!-- Logo and Title -->
      <div class="d-flex align-center mx-4">
        <v-avatar size="40" color="coffee-dark" class="mr-2">
          <v-icon icon="mdi-coffee" color="cream" size="24" />
        </v-avatar>
        <v-app-bar-title class="title-text">
          <span class="main-title">Brew</span>
          <span class="sub-title">Management</span>
        </v-app-bar-title>
      </div>

      <!-- Right side actions - Only Profile -->
      <template #append>
        <!-- Profile Menu - Simplified -->
        <v-menu location="bottom end" offset="10">
          <template #activator="{ props }">
            <v-btn v-bind="props" variant="text" color="cream" class="profile-btn" height="48" rounded="pill">
              <!-- Centered Avatar -->
              <v-avatar size="36" color="coffee-dark" class="d-flex align-center justify-center">
                <v-icon icon="mdi-account-tie" color="cream" size="24" />
              </v-avatar>
              <span class="ml-2 user-name">Manager</span>
              <v-icon icon="mdi-chevron-down" color="cream" size="20" class="ml-1" />
            </v-btn>
          </template>

          <v-card min-width="200" class="profile-card">
            <v-list>
              <v-list-item>
                <template #prepend>
                  <v-avatar size="44" color="coffee-dark" class="d-flex align-center justify-center">
                    <v-icon icon="mdi-account-tie" color="cream" size="28" />
                  </v-avatar>
                </template>
                <v-list-item-title class="font-weight-bold">Manager</v-list-item-title>
                <v-list-item-subtitle>manager@brewshop.com</v-list-item-subtitle>
              </v-list-item>

              <v-divider class="my-2" />

              <v-list-item @click="logout" link>
                <template #prepend>
                  <v-icon icon="mdi-logout" color="coffee-light" />
                </template>
                <v-list-item-title class="text-coffee-light">Sign Out</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-card>
        </v-menu>
      </template>
    </v-app-bar>

    <!-- Navigation Drawer - Coffee Theme -->
    <v-navigation-drawer
      v-model="drawer"
      color="coffee-brown"
      width="280"
      :permanent="true"
    >
      <!-- Shop Info -->
      <div class="shop-info pa-4">
        <v-avatar size="56" color="coffee-dark" class="shop-logo d-flex align-center justify-center">
          <v-icon icon="mdi-coffee-maker" color="cream" size="32" />
        </v-avatar>
        <div class="ml-3">
          <div class="font-weight-bold cream--text text-h6">Brew & Beans</div>
          <div class="text-caption cream--text text--lighten-1">Coffee Shop Management</div>
          <v-chip size="small" color="coffee-light" class="mt-1">
            <v-icon icon="mdi-clock-outline" size="14" class="mr-1" />
            Open: 7AM - 9PM
          </v-chip>
        </div>
      </div>

      <v-divider color="cream" opacity="0.2" />

      <!-- Main Navigation -->
      <v-list density="comfortable" nav class="pa-2">
        <v-list-item
          v-for="item in menuItems"
          :key="item.title"
          :to="item.route"
          :active="currentRoute === item.route"
          class="menu-item mb-1"
          rounded="lg"
        >
          <template #prepend>
            <v-icon :icon="item.icon" :color="currentRoute === item.route ? 'coffee-light' : 'cream'" />
          </template>
          <v-list-item-title :class="currentRoute === item.route ? 'text-coffee-light' : 'cream--text'">
            {{ item.title }}
          </v-list-item-title>
        </v-list-item>
      </v-list>

      <!-- Empty space -->
      <v-divider color="cream" opacity="0.2" class="my-4" />
      
      <!-- Empty space -->
      <div class="pa-4">
        <!-- This space is intentionally left empty -->
      </div>
    </v-navigation-drawer>

    <!-- Main Content -->
    <v-main class="main-content">
      <v-container fluid class="pa-6">
        <slot />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from '#app'

const drawer = ref(true)
const router = useRouter()
const route = useRoute()

const currentRoute = computed(() => route.path)

const menuItems = ref([
  { title: 'Dashboard', icon: 'mdi-view-dashboard-outline', route: '/dashboard' },
  { title: 'Coffee Menu', icon: 'mdi-coffee-outline', route: '/coffee' },
  { title: 'Orders', icon: 'mdi-clipboard-list-outline', route: '/orders' },
  { title: 'Members', icon: 'mdi-account-group-outline', route: '/customers' }
])

const logout = () => {
  localStorage.removeItem('coffee_shop_token')
  router.push('/login')
}
</script>

<style scoped>
/* Custom color theme */
:deep(.v-app-bar) {
  background: linear-gradient(135deg, #4E342E 0%, #3E2723 100%);
}

:deep(.v-navigation-drawer) {
  background: linear-gradient(180deg, #3E2723 0%, #5D4037 100%);
}

.coffee-brown {
  background-color: #5D4037 !important;
}

.coffee-dark {
  background-color: #3E2723 !important;
}

.coffee-medium {
  background-color: #795548 !important;
}

.coffee-light {
  background-color: #D7CCC8 !important;
}

.cream {
  color: #FFF8E1 !important;
}

.text-coffee-light {
  color: #D7CCC8 !important;
}

/* Custom Styles */
.menu-btn {
  background: rgba(255, 248, 225, 0.1) !important;
  border-radius: 10px !important;
}

.menu-btn:hover {
  background: rgba(255, 248, 225, 0.2) !important;
}

.title-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.main-title {
  font-size: 1.8rem;
  font-weight: 800;
  color: #FFF8E1;
  letter-spacing: -0.5px;
}

.sub-title {
  font-size: 0.8rem;
  color: #D7CCC8;
  font-weight: 400;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.profile-btn {
  border-radius: 25px !important;
  padding: 4px 16px 4px 8px !important;
  background: rgba(255, 248, 225, 0.1) !important;
  display: flex;
  align-items: center;
  justify-content: center;
}

.profile-btn:hover {
  background: rgba(255, 248, 225, 0.2) !important;
}

.user-name {
  color: #FFF8E1;
  font-weight: 500;
  font-size: 0.9rem;
  line-height: 1;
  margin-top: 2px;
}

.profile-card {
  border-radius: 16px !important;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2) !important;
}

.shop-info {
  display: flex;
  align-items: center;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 0 0 20px 20px;
  margin-bottom: 8px;
}

.shop-logo {
  border: 3px solid rgba(255, 248, 225, 0.2);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.menu-item {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.menu-item:hover {
  background: rgba(255, 248, 225, 0.1) !important;
  transform: translateX(4px);
}

.menu-item.v-list-item--active {
  background: linear-gradient(90deg, rgba(255, 248, 225, 0.15) 0%, rgba(255, 248, 225, 0.05) 100%) !important;
  border-left: 4px solid #D7CCC8;
}

.main-content {
  background: linear-gradient(135deg, #FFF8E1 0%, #FFECB3 50%, #FFE082 100%);
  min-height: 100vh;
}

/* Avatar center alignment fix */
:deep(.v-avatar) {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
}

/* Custom scrollbar for drawer */
:deep(.v-navigation-drawer__content) {
  scrollbar-width: thin;
  scrollbar-color: #D7CCC8 #3E2723;
}

:deep(.v-navigation-drawer__content::-webkit-scrollbar) {
  width: 6px;
}

:deep(.v-navigation-drawer__content::-webkit-scrollbar-track) {
  background: #3E2723;
}

:deep(.v-navigation-drawer__content::-webkit-scrollbar-thumb) {
  background-color: #D7CCC8;
  border-radius: 3px;
}
</style>

<style>
/* Global coffee shop theme */
.v-btn {
  text-transform: none !important;
  letter-spacing: 0.3px !important;
}

.v-card {
  border-radius: 16px !important;
}

.v-list-item {
  border-radius: 12px !important;
}

.v-chip {
  border-radius: 8px !important;
}

.v-text-field .v-field {
  border-radius: 12px !important;
}

.v-table {
  border-radius: 16px !important;
  overflow: hidden;
}

.v-avatar {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
}
</style>