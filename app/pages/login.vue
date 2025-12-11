<template>
  <v-card width="500" class="login-card" elevation="0">
    <!-- Coffee Cup Background Decoration -->
    <div class="coffee-cup-decoration">
      <v-icon icon="mdi-coffee-outline" size="48" color="rgba(255, 248, 225, 0.3)" />
    </div>
    
    <!-- Coffee Bean Pattern -->
    <div class="bean-pattern">
      <v-icon v-for="i in 6" :key="i" icon="mdi-coffee" class="bean" :style="{ left: `${i * 15}%` }" />
    </div>

    <!-- Header Section -->
    <div class="text-center mb-10">
      <div class="logo-container mb-6">
        <v-icon icon="mdi-coffee-maker" size="64" color="#FFF8E1" />
        <div class="logo-glow"></div>
      </div>

      <v-card-title class="text-h2 font-weight-black pa-0 mb-2 brand-title">
        Brew<span class="text-coffee-accent">.</span>Beans
      </v-card-title>
      <v-card-subtitle class="text-subtitle-1 pa-0 brand-subtitle">
        <span class="tagline">Brewing Perfection</span>
        <div class="subtext">Coffee Shop Management</div>
      </v-card-subtitle>
    </div>

    <!-- Login Form -->
    <v-card-text class="pa-0">
      <!-- Username/Email Field -->
      <v-text-field
        v-model="username"
        label="Username or Email"
        prepend-inner-icon="mdi-account-outline"
        variant="outlined"
        type="text"
        class="mb-6 input-field"
        color="coffee-medium"
        bg-color="white"
        density="comfortable"
        hide-details
        rounded="lg"
      >
        <template v-slot:label>
          <span class="input-label">Username or Email</span>
        </template>
      </v-text-field>

      <!-- Password Field -->
      <v-text-field
        v-model="password"
        label="Password"
        prepend-inner-icon="mdi-lock-outline"
        :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
        @click:append-inner="showPassword = !showPassword"
        :type="showPassword ? 'text' : 'password'"
        variant="outlined"
        class="mb-8 input-field"
        color="coffee-medium"
        bg-color="white"
        density="comfortable"
        hide-details
        rounded="lg"
      >
        <template v-slot:label>
          <span class="input-label">Password</span>
        </template>
      </v-text-field>

      <!-- Remember Me & Forgot Password -->
      <div class="d-flex justify-space-between align-center mb-8">
        <v-checkbox
          v-model="rememberMe"
          label="Remember me"
          color="coffee-medium"
          density="compact"
          hide-details
          class="remember-checkbox"
        >
          <template v-slot:label>
            <span class="checkbox-label">Remember me</span>
          </template>
        </v-checkbox>
        
        <a href="#" class="forgot-password" @click.prevent="forgotPassword">
          Forgot Password?
        </a>
      </div>

      <!-- Login Button -->
      <v-btn 
        color="coffee-medium" 
        block 
        size="x-large"
        @click="login"
        :loading="loading"
        class="login-btn mb-6"
        height="56"
        rounded="pill"
      >
        <v-icon left icon="mdi-coffee-to-go" size="24" />
        <span class="btn-text">Brew & Login</span>
        <v-icon right icon="mdi-arrow-right" size="20" />
      </v-btn>

      <!-- Quick Login Button (Alternative) -->
      <div class="quick-login-section">
        <div class="quick-login-hint mb-4">
          <span class="hint-text">Or simply click below to quickly access:</span>
        </div>
        
        <v-btn 
          color="coffee-light" 
          @click="quickAccess"
          class="quick-access-btn"
          block
          rounded="lg"
          size="large"
        >
          <v-icon left icon="mdi-coffee-maker" size="20" />
          Quick Access to Dashboard
        </v-btn>
      </div>
    </v-card-text>

    <!-- Footer -->
    <v-card-actions class="justify-center pt-8">
      <div class="text-center">
        <div class="text-caption footer-text mb-1">
          <v-icon icon="mdi-copyright" size="12" /> 2025 Brew.Beans Management
        </div>
        <div class="text-caption footer-subtext">
          Made with <v-icon icon="mdi-heart" size="12" color="error" /> for coffee lovers
        </div>
      </div>
    </v-card-actions>
  </v-card>
</template>

<script setup>
definePageMeta({ layout: 'login' })

const router = useRouter()
const username = ref('')
const password = ref('')
const showPassword = ref(false)
const rememberMe = ref(false)
const loading = ref(false)

// Login function - no validation, always goes to dashboard
const login = async () => {
  loading.value = true
  
  // Optional: Store user session if remember me is checked
  if (rememberMe.value && username.value) {
    localStorage.setItem('coffee_shop_user', JSON.stringify({
      username: username.value || 'Guest',
      role: 'user',
      timestamp: new Date().toISOString()
    }))
  }
  
  // Always navigate to dashboard after short delay
  setTimeout(() => {
    router.push('/dashboard')
    loading.value = false
  }, 500)
}

// Quick access without any credentials
const quickAccess = () => {
  router.push('/dashboard')
}

const forgotPassword = () => {
  // Show a simple message since no real auth
  alert('In a real system, this would send a password reset email. For demo, just click "Quick Access to Dashboard" below.')
}
</script>

<style scoped>
.login-card {
  border-radius: 28px !important;
  background: linear-gradient(135deg, rgba(93, 64, 55, 0.95) 0%, rgba(62, 39, 35, 0.95) 100%);
  border: 1px solid rgba(255, 248, 225, 0.2);
  position: relative;
  overflow: hidden;
  padding: 48px 40px;
  backdrop-filter: blur(10px);
  animation: slideIn 0.6s ease-out;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4) !important;
}

/* Decorative Elements */
.coffee-cup-decoration {
  position: absolute;
  top: 30px;
  right: 30px;
  opacity: 0.3;
  animation: float 6s ease-in-out infinite;
}

.bean-pattern {
  position: absolute;
  top: 40px;
  left: 0;
  width: 100%;
  height: 40px;
}

.bean {
  position: absolute;
  font-size: 20px;
  color: rgba(215, 204, 200, 0.2);
  animation: beanFloat 4s ease-in-out infinite;
}

.bean:nth-child(odd) {
  animation-delay: 0.5s;
  animation-duration: 5s;
}

/* Logo Container */
.logo-container {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6D4C41 0%, #4E342E 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  position: relative;
  border: 3px solid rgba(255, 248, 225, 0.3);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  animation: pulse 2s infinite;
}

.logo-glow {
  position: absolute;
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 248, 225, 0.1) 0%, transparent 70%);
  z-index: -1;
}

/* Branding */
.brand-title {
  color: #FFF8E1;
  letter-spacing: -1px;
  line-height: 1.1;
}

.text-coffee-accent {
  color: #D7CCC8;
}

.brand-subtitle {
  color: #D7CCC8;
}

.tagline {
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #D7CCC8;
  margin-bottom: 4px;
  display: block;
}

.subtext {
  font-size: 0.9rem;
  color: rgba(255, 248, 225, 0.7);
  font-weight: 300;
}

/* Input Fields */
.input-field {
  border-radius: 14px !important;
}

.input-field :deep(.v-field) {
  background: rgba(255, 255, 255, 0.95) !important;
  border: 2px solid rgba(109, 76, 65, 0.2) !important;
  transition: all 0.3s ease;
}

.input-field :deep(.v-field:hover),
.input-field :deep(.v-field.v-field--focused) {
  border-color: #6D4C41 !important;
  box-shadow: 0 4px 12px rgba(109, 76, 65, 0.15) !important;
}

.input-label {
  color: #5D4037 !important;
  font-weight: 500;
}

/* Checkbox */
.checkbox-label {
  color: #D7CCC8 !important;
  font-size: 0.9rem;
}

/* Forgot Password */
.forgot-password {
  color: #D7CCC8;
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.3s ease;
}

.forgot-password:hover {
  color: #FFF8E1;
  text-decoration: underline;
}

/* Login Button */
.login-btn {
  background: linear-gradient(90deg, #6D4C41 0%, #4E342E 100%) !important;
  box-shadow: 0 6px 20px rgba(109, 76, 65, 0.4) !important;
  transition: all 0.3s ease !important;
  position: relative;
  overflow: hidden;
}

.login-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.6s ease;
}

.login-btn:hover {
  transform: translateY(-2px) !important;
  box-shadow: 0 8px 25px rgba(109, 76, 65, 0.6) !important;
}

.login-btn:hover::before {
  left: 100%;
}

.btn-text {
  font-weight: 700;
  letter-spacing: 0.5px;
  color: #FFF8E1;
}

/* Quick Login Section */
.quick-login-section {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid rgba(215, 204, 200, 0.2);
}

.quick-login-hint {
  text-align: center;
}

.hint-text {
  color: #D7CCC8;
  font-size: 0.9rem;
  opacity: 0.8;
}

.quick-access-btn {
  background: rgba(255, 248, 225, 0.1) !important;
  border: 1px solid rgba(215, 204, 200, 0.3) !important;
  color: #FFF8E1 !important;
  transition: all 0.3s ease;
}

.quick-access-btn:hover {
  background: rgba(255, 248, 225, 0.2) !important;
  border-color: #FFF8E1 !important;
  transform: translateY(-1px);
}

/* Footer */
.footer-text {
  color: rgba(255, 248, 225, 0.6);
}

.footer-subtext {
  color: rgba(255, 248, 225, 0.4);
}

/* Responsive */
@media (max-width: 600px) {
  .login-card {
    width: 90vw;
    padding: 32px 24px;
    margin: 0 20px;
  }
  
  .brand-title {
    font-size: 2.5rem !important;
  }
}
</style>

<style>
/* Animations in separate unscoped style tag */
@keyframes slideIn {
  from { 
    opacity: 0; 
    transform: translateY(30px) scale(0.95); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0) scale(1); 
  }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

@keyframes float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-10px) rotate(5deg); }
}

@keyframes beanFloat {
  0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.2; }
  50% { transform: translateY(-15px) rotate(180deg); opacity: 0.5; }
}

/* Custom colors for the theme */
.text-coffee-light {
  color: #D7CCC8 !important;
}

.text-coffee-medium {
  color: #6D4C41 !important;
}

.bg-coffee-medium {
  background-color: #6D4C41 !important;
}

.bg-coffee-dark {
  background-color: #3E2723 !important;
}

.gap-3 {
  gap: 12px;
}
</style>