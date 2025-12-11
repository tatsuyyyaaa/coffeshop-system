<template>
  <v-app>
    <!-- Coffee Shop Login Background -->
    <v-main class="coffee-login-layout">
      <!-- Animated Coffee Steam Background -->
      <div class="coffee-steam-background">
        <div v-for="i in 12" :key="i" class="coffee-steam" :style="getSteamStyle(i)"></div>
      </div>
      
      <!-- Coffee Beans Floating Animation -->
      <div class="floating-beans">
        <v-icon v-for="i in 8" :key="`bean-${i}`" icon="mdi-coffee" class="coffee-bean" :style="getBeanStyle(i)" />
      </div>
      
      <!-- Main Content Slot -->
      <div class="login-content-wrapper">
        <!-- Left Side - Branding -->
        <div class="coffee-branding">
          <div class="brand-logo">
            <v-icon icon="mdi-coffee-maker" size="64" color="#FFF8E1" />
          </div>
          <h1 class="brand-title">Brew & Beans</h1>
          <p class="brand-subtitle">Coffee Shop Management System</p>
          
          <div class="coffee-features">
            <v-card v-for="feature in features" :key="feature.title" class="feature-card" color="rgba(255, 255, 255, 0.1)">
              <v-icon :icon="feature.icon" color="#D7CCC8" size="24" />
              <div class="feature-text">
                <div class="feature-title">{{ feature.title }}</div>
                <div class="feature-desc">{{ feature.description }}</div>
              </div>
            </v-card>
          </div>
        </div>
        
        <!-- Right Side - Login Form Area -->
        <div class="login-form-container">
          <slot />
        </div>
      </div>
      
      <!-- Footer -->
      <div class="login-footer">
        <div class="footer-text">
          <v-icon icon="mdi-copyright" size="14" /> 2024 Brew & Beans Management
        </div>
        <div class="footer-links">
          <a href="#" class="footer-link">Privacy Policy</a>
          <span class="divider">•</span>
          <a href="#" class="footer-link">Terms of Service</a>
          <span class="divider">•</span>
          <a href="#" class="footer-link">Support</a>
        </div>
      </div>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'

const features = ref([
  {
    icon: 'mdi-coffee-outline',
    title: 'Menu Management',
    description: 'Manage coffee recipes & pricing'
  },
  {
    icon: 'mdi-clipboard-list-outline',
    title: 'Order Tracking',
    description: 'Real-time order processing'
  },
  {
    icon: 'mdi-chart-line',
    title: 'Sales Analytics',
    description: 'Daily performance insights'
  },
  {
    icon: 'mdi-account-group-outline',
    title: 'Staff Scheduling',
    description: 'Barista shift management'
  }
])

const getSteamStyle = (index) => {
  const left = `${15 + (index * 6)}%`
  const animationDelay = `${index * 0.3}s`
  const opacity = 0.1 + (index % 4) * 0.15
  
  return {
    left,
    animationDelay,
    opacity
  }
}

const getBeanStyle = (index) => {
  const left = `${5 + (index * 12)}%`
  const animationDelay = `${index * 0.5}s`
  const fontSize = `${14 + (index % 3) * 4}px`
  const color = index % 2 === 0 ? '#4E342E' : '#3E2723'
  
  return {
    left,
    animationDelay,
    fontSize,
    color
  }
}
</script>

<style scoped>
.coffee-login-layout {
  background: linear-gradient(135deg, #8D6E63 0%, #5D4037 50%, #3E2723 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  position: relative;
  padding: 20px;
}

/* Animated Coffee Steam Background */
.coffee-steam-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.coffee-steam {
  position: absolute;
  bottom: 0;
  width: 60px;
  height: 150px;
  background: linear-gradient(to top, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 100%);
  border-radius: 30px 30px 0 0;
  animation: steam-rise 6s infinite ease-in-out;
  filter: blur(10px);
}

@keyframes steam-rise {
  0% {
    transform: translateY(0) scale(0.8);
    opacity: 0.1;
  }
  50% {
    transform: translateY(-100px) scale(1.2);
    opacity: 0.3;
  }
  100% {
    transform: translateY(-200px) scale(0.8);
    opacity: 0;
  }
}

/* Floating Coffee Beans */
.floating-beans {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.coffee-bean {
  position: absolute;
  bottom: -50px;
  opacity: 0.3;
  animation: bean-float 15s infinite linear;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
}

@keyframes bean-float {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.3;
  }
  50% {
    transform: translateY(-80vh) rotate(180deg);
    opacity: 0.6;
  }
  100% {
    transform: translateY(-160vh) rotate(360deg);
    opacity: 0.3;
  }
}

/* Main Content Layout */
.login-content-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  max-width: 1200px;
  width: 100%;
  position: relative;
  z-index: 2;
  align-items: center;
  padding: 40px;
}

/* Left Side - Branding */
.coffee-branding {
  padding-right: 40px;
  border-right: 1px solid rgba(255, 248, 225, 0.2);
}

.brand-logo {
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, #6D4C41 0%, #4E342E 100%);
  border-radius: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);
}

.brand-title {
  font-size: 3rem;
  font-weight: 800;
  color: #FFF8E1;
  margin-bottom: 8px;
  letter-spacing: -0.5px;
  background: linear-gradient(45deg, #FFF8E1 30%, #D7CCC8 70%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.brand-subtitle {
  font-size: 1.1rem;
  color: #D7CCC8;
  margin-bottom: 40px;
  font-weight: 300;
  letter-spacing: 2px;
}

/* Features Cards */
.coffee-features {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin-top: 40px;
}

.feature-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateX(8px);
  border-color: rgba(255, 248, 225, 0.3);
  background: rgba(255, 255, 255, 0.15);
}

.feature-text {
  flex: 1;
}

.feature-title {
  font-size: 1rem;
  font-weight: 600;
  color: #FFF8E1;
  margin-bottom: 4px;
}

.feature-desc {
  font-size: 0.85rem;
  color: #D7CCC8;
  opacity: 0.8;
}

/* Right Side - Form Container */
.login-form-container {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 24px;
  padding: 48px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  min-height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Footer */
.login-footer {
  position: absolute;
  bottom: 20px;
  left: 0;
  width: 100%;
  text-align: center;
  z-index: 2;
  color: rgba(255, 248, 225, 0.7);
  font-size: 0.85rem;
}

.footer-text {
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.footer-links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.footer-link {
  color: rgba(255, 248, 225, 0.7);
  text-decoration: none;
  transition: color 0.3s ease;
  font-size: 0.8rem;
}

.footer-link:hover {
  color: #FFF8E1;
  text-decoration: underline;
}

.divider {
  opacity: 0.5;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .login-content-wrapper {
    grid-template-columns: 1fr;
    gap: 40px;
    max-width: 500px;
  }
  
  .coffee-branding {
    padding-right: 0;
    border-right: none;
    text-align: center;
    border-bottom: 1px solid rgba(255, 248, 225, 0.2);
    padding-bottom: 40px;
  }
  
  .brand-logo {
    margin: 0 auto 24px;
  }
  
  .coffee-features {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .login-content-wrapper {
    padding: 20px;
  }
  
  .coffee-features {
    grid-template-columns: 1fr;
  }
  
  .login-form-container {
    padding: 32px 24px;
  }
  
  .brand-title {
    font-size: 2.2rem;
  }
}
</style>

<style>
/* Global styles for login page */
.login-form-container :deep(.v-card) {
  box-shadow: none !important;
  background: transparent !important;
}

.login-form-container :deep(.v-text-field .v-field) {
  border-radius: 12px !important;
  background: white !important;
  border: 2px solid rgba(93, 64, 55, 0.1) !important;
}

.login-form-container :deep(.v-text-field .v-field:hover) {
  border-color: #6D4C41 !important;
}

.login-form-container :deep(.v-btn) {
  border-radius: 12px !important;
  height: 48px !important;
  font-weight: 600 !important;
  letter-spacing: 0.5px !important;
}
</style>