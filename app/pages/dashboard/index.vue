<template>
  <div>
    <!-- Header -->
    <div class="mb-6">
      <h1 class="text-h3 font-weight-black text-coffee-dark mb-1">☕ Coffee Shop Dashboard</h1>
      <p class="text-subtitle-1 text-coffee-medium">Good morning, Barista! Here's your shop overview.</p>
    </div>

    <!-- Quick Stats -->
    <div class="quick-stats mb-8">
      <div class="d-flex align-center flex-wrap gap-3">
        <v-card class="stat-mini" color="coffee-light" flat>
          <div class="d-flex align-center pa-3">
            <v-icon color="coffee-dark" class="mr-2">mdi-coffee</v-icon>
            <div>
              <div class="text-h5 font-weight-bold text-coffee-dark">{{ stats.totalCoffee || 0 }}</div>
              <div class="text-caption text-coffee-medium">Coffee Types</div>
            </div>
          </div>
        </v-card>

        <v-card class="stat-mini" color="coffee-light" flat>
          <div class="d-flex align-center pa-3">
            <v-icon color="orange" class="mr-2">mdi-clock-outline</v-icon>
            <div>
              <div class="text-h5 font-weight-bold text-coffee-dark">{{ stats.todayOrders || 0 }}</div>
              <div class="text-caption text-coffee-medium">Today's Orders</div>
            </div>
          </div>
        </v-card>

        <v-card class="stat-mini" color="coffee-light" flat>
          <div class="d-flex align-center pa-3">
            <v-icon color="green" class="mr-2">mdi-currency-usd</v-icon>
            <div>
              <div class="text-h5 font-weight-bold text-coffee-dark">${{ stats.todayRevenue || '0.00' }}</div>
              <div class="text-caption text-coffee-medium">Today's Revenue</div>
            </div>
          </div>
        </v-card>

        <v-card class="stat-mini" color="coffee-light" flat>
          <div class="d-flex align-center pa-3">
            <v-icon color="blue" class="mr-2">mdi-account-group</v-icon>
            <div>
              <div class="text-h5 font-weight-bold text-coffee-dark">{{ stats.activeStaff || 0 }}</div>
              <div class="text-caption text-coffee-medium">Staff Online</div>
            </div>
          </div>
        </v-card>
      </div>
    </div>

    <!-- Main Content -->
    <div class="d-flex flex-column flex-md-row gap-4 mb-6">
      <!-- Left Column - Just Quick Actions now -->
      <div class="flex-grow-1">
        <!-- Quick Actions -->
        <v-card elevation="0">
          <v-card-title class="pa-4 pb-2">
            <div class="d-flex align-center">
              <v-icon color="coffee-dark" class="mr-2">mdi-lightning-bolt</v-icon>
              <span class="text-h6 font-weight-bold">Quick Actions</span>
            </div>
          </v-card-title>
          <v-card-text class="pa-4 pt-0">
            <div class="d-flex flex-wrap gap-2">
              <v-btn color="coffee-medium" @click="navigateTo('/orders')" size="small" rounded="lg">
                <v-icon left>mdi-plus</v-icon>
                New Order
              </v-btn>
              <v-btn color="coffee-light" @click="navigateTo('/coffee')" size="small" rounded="lg">
                <v-icon left>mdi-coffee</v-icon>
                Menu
              </v-btn>
              <v-btn color="coffee-light" @click="navigateTo('/customers')" size="small" rounded="lg">
                <v-icon left>mdi-account</v-icon>
                Customers
              </v-btn>
            </div>
          </v-card-text>
        </v-card>
      </div>

      <!-- Right Column - Today's Summary -->
      <div style="min-width: 300px;">
        <!-- Today's Summary -->
        <v-card elevation="0">
          <v-card-title class="pa-4 pb-2">
            <div class="d-flex align-center">
              <v-icon color="coffee-dark" class="mr-2">mdi-chart-bar</v-icon>
              <span class="text-h6 font-weight-bold">Today's Summary</span>
            </div>
          </v-card-title>
          <v-card-text class="pa-4 pt-0">
            <div class="summary-item d-flex justify-space-between mb-3 pb-2">
              <div class="text-body-2 text-coffee-medium">Total Orders</div>
              <div class="text-h6 font-weight-bold text-coffee-dark">{{ stats.todayOrders || 0 }}</div>
            </div>
            <div class="summary-item d-flex justify-space-between mb-3 pb-2">
              <div class="text-body-2 text-coffee-medium">Revenue</div>
              <div class="text-h6 font-weight-bold text-coffee-dark">${{ stats.todayRevenue || '0.00' }}</div>
            </div>
            <div class="summary-item d-flex justify-space-between">
              <div class="text-body-2 text-coffee-medium">Avg Order Value</div>
              <div class="text-h6 font-weight-bold text-coffee-dark">${{ stats.avgOrderValue || '0.00' }}</div>
            </div>
          </v-card-text>
        </v-card>
      </div>
    </div>

    <!-- Recent Activity -->
    <v-card class="mt-4" elevation="0">
      <v-card-title class="pa-4 pb-2">
        <div class="d-flex align-center">
          <v-icon color="coffee-dark" class="mr-2">mdi-history</v-icon>
          <span class="text-h6 font-weight-bold">Recent Activity</span>
        </div>
      </v-card-title>
      <v-card-text class="pa-4 pt-0">
        <div v-if="recentActivity.length === 0" class="text-center py-6">
          <v-icon size="48" color="coffee-light" class="mb-3">mdi-history</v-icon>
          <div class="text-subtitle-1 text-coffee-medium">No recent activity</div>
        </div>
        
        <div v-else class="activity-timeline">
          <div v-for="activity in recentActivity" :key="activity.id" class="activity-item d-flex mb-4">
            <div class="activity-icon mr-3">
              <v-avatar size="36" :color="getActivityColor(activity.type)" class="elevation-1">
                <v-icon color="white">{{ getActivityIcon(activity.type) }}</v-icon>
              </v-avatar>
            </div>
            <div class="activity-content flex-grow-1">
              <div class="font-weight-bold text-coffee-dark">{{ activity.title }}</div>
              <div class="text-caption text-coffee-medium">{{ activity.description }}</div>
              <div class="text-caption text-coffee-light mt-1">{{ activity.time }}</div>
            </div>
          </div>
        </div>
      </v-card-text>
    </v-card>
  </div>
</template>

<script setup>
// Import required dependencies
import { ref, onMounted } from 'vue'
import { useRouter } from '#imports'

// Get router for navigation
const router = useRouter()

// Get runtime config for API base URL
const config = useRuntimeConfig()
const baseUrl = config.public.baseUrl // e.g., http://localhost:1337

// Data refs
const stats = ref({
  totalCoffee: 0,
  todayOrders: 0,
  todayRevenue: '0.00',
  activeStaff: 0,
  avgOrderValue: '0.00'
})

const recentActivity = ref([])
const loading = ref(true)

// Helper function to format time ago
const formatTimeAgo = (dateString) => {
  if (!dateString) return 'Just now'
  
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now - date
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)
  
  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins} min ago`
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`
  
  return date.toLocaleDateString()
}

// Get today's date in YYYY-MM-DD format
const getTodayDate = () => {
  const today = new Date()
  return today.toISOString().split('T')[0]
}

// Load all dashboard data
const loadDashboardData = async () => {
  loading.value = true
  try {
    console.log('Loading dashboard data from:', baseUrl)
    
    // Fetch all data in parallel for better performance
    const [coffeesRes, ordersRes, customersRes] = await Promise.all([
      $fetch(`${baseUrl}/api/coffees`),
      $fetch(`${baseUrl}/api/orders`),
      $fetch(`${baseUrl}/api/customers`)
    ])
    
    console.log('API Responses:', { coffeesRes, ordersRes, customersRes })
    
    // Get today's date for filtering
    const today = getTodayDate()
    
    // Calculate today's orders
    const todayOrdersList = ordersRes.data?.filter(order => {
      const orderDate = order.createdAt ? order.createdAt.split('T')[0] : ''
      return orderDate === today
    }) || []
    
    // Calculate today's revenue
    const todayRevenue = todayOrdersList.reduce((sum, order) => {
      return sum + (parseFloat(order.totalAmount) || 0)
    }, 0)
    
    // Calculate average order value
    const avgOrderValue = todayOrdersList.length > 0 
      ? (todayRevenue / todayOrdersList.length).toFixed(2)
      : '0.00'
    
    // Update stats
    stats.value = {
      totalCoffee: coffeesRes.data?.length || 0,
      todayOrders: todayOrdersList.length,
      todayRevenue: todayRevenue.toFixed(2),
      activeStaff: customersRes.data?.length || 0,
      avgOrderValue: avgOrderValue
    }
    
    // Create recent activity from latest orders
    const recentOrders = ordersRes.data?.slice(0, 5) || []
    recentActivity.value = recentOrders.map((order, index) => {
      const attributes = order.attributes || order
      return {
        id: order.id || index,
        type: 'order',
        title: 'New Order',
        description: `Order #${attributes.orderNumber || order.orderNumber || `ORD-${order.id}`} placed`,
        time: formatTimeAgo(order.createdAt || attributes.createdAt)
      }
    })
    
    console.log('Dashboard data loaded:', stats.value)
    
  } catch (error) {
    console.error('Failed to load dashboard data:', error)
    
    // Show error state
    stats.value = {
      totalCoffee: 0,
      todayOrders: 0,
      todayRevenue: '0.00',
      activeStaff: 0,
      avgOrderValue: '0.00'
    }
    
    recentActivity.value = [{
      id: 1,
      type: 'error',
      title: 'Connection Error',
      description: 'Failed to load dashboard data',
      time: 'Just now'
    }]
    
  } finally {
    loading.value = false
  }
}

// Navigation function
const navigateTo = (path) => {
  router.push(path)
}

// Activity helper functions
const getActivityColor = (type) => {
  const colors = {
    'order': '#6D4C41',
    'product': '#4CAF50',
    'customer': '#2196F3',
    'staff': '#FF9800',
    'error': '#F44336'
  }
  return colors[type] || '#6D4C41'
}

const getActivityIcon = (type) => {
  const icons = {
    'order': 'mdi-coffee-to-go',
    'product': 'mdi-coffee',
    'customer': 'mdi-account',
    'staff': 'mdi-account-group',
    'error': 'mdi-alert'
  }
  return icons[type] || 'mdi-coffee'
}

// Load data when component mounts
onMounted(() => {
  loadDashboardData()
})
</script>

<style scoped>
.text-coffee-dark {
  color: #3E2723 !important;
}

.text-coffee-medium {
  color: #6D4C41 !important;
}

.text-coffee-light {
  color: #D7CCC8 !important;
}

.stat-mini {
  flex: 1;
  min-width: 160px;
  border-radius: 12px !important;
  transition: all 0.3s ease;
  cursor: pointer;
}

.stat-mini:hover {
  transform: translateY(-2px);
  background-color: #FFF3E0 !important;
}

.v-card {
  border-radius: 16px !important;
  border: 1px solid rgba(215, 204, 200, 0.3);
}

.v-btn {
  text-transform: none !important;
  letter-spacing: 0.3px !important;
}

.gap-2 {
  gap: 8px;
}

.gap-3 {
  gap: 12px;
}

.gap-4 {
  gap: 16px;
}

.summary-item {
  border-bottom: 1px solid rgba(215, 204, 200, 0.2);
}

.summary-item:last-child {
  border-bottom: none;
}

.activity-item {
  border-bottom: 1px solid rgba(215, 204, 200, 0.3);
  padding-bottom: 16px;
}

.activity-item:last-child {
  border-bottom: none;
}
</style>