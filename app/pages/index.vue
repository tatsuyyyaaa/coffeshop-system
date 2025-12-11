<template>
  <div class="fill-height d-flex align-center justify-center">
    <v-card width="400" class="pa-6 text-center" elevation="2">
      <v-progress-circular
        indeterminate
        color="purple"
        size="64"
        width="6"
        class="mb-4"
      ></v-progress-circular>
      <v-card-title class="text-h5 justify-center">
        Loading Inventory System
      </v-card-title>
      <v-card-subtitle class="text-body-1">
        Redirecting to dashboard...
      </v-card-subtitle>
    </v-card>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

// Redirect after a short delay to show loading screen
onMounted(() => {
  setTimeout(() => {
    router.push('/login')
  }, 1000)
})
</script>

<style scoped>
.fill-height {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}
</style>