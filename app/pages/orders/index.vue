<template>
  <div>
    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h1 class="text-h4 font-weight-bold text-coffee-dark">📦 Order Management</h1>
        <p class="text-subtitle-1 text-coffee-medium">Manage coffee shop orders</p>
      </div>
      <v-btn 
        color="coffee-medium" 
        @click="createOrderDialog = true" 
        prepend-icon="mdi-plus"
        rounded="lg"
        size="large"
      >
        New Order
      </v-btn>
    </div>

    <!-- Stats Cards - CHANGED TO ORDER TYPES -->
    <v-row class="mb-8">
      <v-col cols="12" md="3">
        <v-card color="coffee-light" class="rounded-lg">
          <v-card-text class="pa-4">
            <div class="d-flex align-center">
              <v-icon color="coffee-dark" size="40" class="mr-3">mdi-table-chair</v-icon>
              <div>
                <div class="text-h5 font-weight-bold text-coffee-dark">{{ dineInCount }}</div>
                <div class="text-caption text-coffee-medium">Dine-in</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="3">
        <v-card color="green-lighten-5" class="rounded-lg">
          <v-card-text class="pa-4">
            <div class="d-flex align-center">
              <v-icon color="green-darken-2" size="40" class="mr-3">mdi-food-takeout-box</v-icon>
              <div>
                <div class="text-h5 font-weight-bold text-green-darken-2">{{ takeawayCount }}</div>
                <div class="text-caption text-green-darken-2">Takeaway</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="3">
        <v-card color="blue-lighten-5" class="rounded-lg">
          <v-card-text class="pa-4">
            <div class="d-flex align-center">
              <v-icon color="blue-darken-2" size="40" class="mr-3">mdi-moped</v-icon>
              <div>
                <div class="text-h5 font-weight-bold text-blue-darken-2">{{ deliveryCount }}</div>
                <div class="text-caption text-blue-darken-2">Delivery</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="3">
        <v-card color="coffee-medium" class="rounded-lg">
          <v-card-text class="pa-4">
            <div class="d-flex align-center">
              <v-icon color="white" size="40" class="mr-3">mdi-receipt</v-icon>
              <div>
                <div class="text-h5 font-weight-bold text-white">{{ orders.length }}</div>
                <div class="text-caption text-coffee-light">Total Orders</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Order Table - SIMPLIFIED (Only 3 fields in table) -->
    <v-card class="pa-4 rounded-lg" elevation="2">
      <v-card-title class="pa-0 pb-4">
        <div class="d-flex align-center">
          <v-icon color="coffee-dark" class="mr-2">mdi-receipt</v-icon>
          <span class="text-h6">All Orders</span>
          <v-chip color="coffee-light" text-color="coffee-dark" class="ml-3" size="small">
            {{ orders.length }} orders
          </v-chip>
        </div>
      </v-card-title>
      
      <v-data-table 
        :items="orders" 
        :headers="headers" 
        :loading="loading"
        class="elevation-1 rounded-lg"
        :items-per-page="10"
      >
        <template v-slot:loading>
          <div class="text-center py-8">
            <v-progress-circular indeterminate color="coffee-dark" size="48"></v-progress-circular>
            <div class="mt-4 text-subtitle-1">Loading orders...</div>
          </div>
        </template>
        
        <template v-slot:[`item.customerName`]="{ item }">
          <div class="font-weight-medium">{{ item.customerName }}</div>
        </template>
        
        <template v-slot:[`item.orderType`]="{ item }">
          <v-chip 
            color="coffee-light" 
            text-color="coffee-dark"
            size="small"
          >
            {{ item.orderType }}
          </v-chip>
        </template>
        
        <template v-slot:[`item.totalAmount`]="{ item }">
          <div class="font-weight-bold text-green-darken-3">
            ${{ item.totalAmount.toFixed(2) }}
          </div>
        </template>
        
        <template v-slot:[`item.actions`]="{ item }">
          <div class="d-flex gap-1">
            <v-btn 
              icon="mdi-eye-outline" 
              color="blue" 
              size="small" 
              variant="text"
              @click="viewOrder(item)"
              title="View"
            ></v-btn>
            <v-btn 
              icon="mdi-pencil-outline" 
              color="green" 
              size="small" 
              variant="text"
              @click="editOrder(item)"
              title="Edit"
            ></v-btn>
            <v-btn 
              icon="mdi-delete-outline" 
              color="red" 
              size="small" 
              variant="text"
              @click="deleteOrder(item)"
              title="Delete"
            ></v-btn>
          </div>
        </template>
      </v-data-table>
    </v-card>

    <!-- CREATE ORDER DIALOG - 3 Textfields -->
    <v-dialog width="500" v-model="createOrderDialog" persistent>
      <v-card class="rounded-lg">
        <v-toolbar color="coffee-medium" class="rounded-t-lg">
          <v-toolbar-title class="text-white">
            <v-icon start color="white">mdi-plus</v-icon>
            Create New Order
          </v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon @click="createOrderDialog = false" color="white" variant="text">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>
        <v-card-text class="pa-6">
          <v-form class="pt-3 pb-2" ref="createForm">
            <!-- 1st Textfield: Customer Name -->
            <v-text-field 
              v-model="orderData.customerName" 
              label="Customer Name" 
              required
              variant="outlined"
              density="comfortable"
              prepend-inner-icon="mdi-account"
              class="mb-4"
            ></v-text-field>
            
            <!-- 2nd Textfield: Order Type (Select) -->
            <v-select
              v-model="orderData.orderType"
              :items="orderTypes"
              label="Order Type"
              required
              variant="outlined"
              density="comfortable"
              prepend-inner-icon="mdi-food-takeout-box"
              class="mb-4"
            ></v-select>
            
            <!-- 3rd Textfield: Total Amount -->
            <v-text-field 
              v-model.number="orderData.totalAmount" 
              label="Total Amount ($)" 
              type="number" 
              required
              variant="outlined"
              density="comfortable"
              prepend-inner-icon="mdi-currency-usd"
              class="mb-6"
            ></v-text-field>
            
            <div class="d-flex gap-2">
              <v-btn 
                @click="createOrderDialog = false" 
                variant="outlined" 
                color="grey" 
                class="flex-grow-1"
                rounded="lg"
              >
                Cancel
              </v-btn>
              <v-btn 
                @click="createOrder()" 
                color="coffee-medium" 
                class="flex-grow-1"
                :loading="creating"
                rounded="lg"
                prepend-icon="mdi-check"
              >
                Create Order
              </v-btn>
            </div>
          </v-form>
        </v-card-text>
      </v-card>
    </v-dialog>

    <!-- EDIT ORDER DIALOG - 3 Textfields -->
    <v-dialog width="500" v-model="editOrderDialog" persistent>
      <v-card class="rounded-lg">
        <v-toolbar color="green-darken-2" class="rounded-t-lg">
          <v-toolbar-title class="text-white">
            <v-icon start color="white">mdi-pencil</v-icon>
            Edit Order
          </v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon @click="editOrderDialog = false" color="white" variant="text">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>
        <v-card-text class="pa-6">
          <v-form class="pt-3 pb-2" ref="editForm">
            <!-- 1st Textfield: Customer Name -->
            <v-text-field 
              v-model="editOrderData.customerName" 
              label="Customer Name" 
              required
              variant="outlined"
              density="comfortable"
              prepend-inner-icon="mdi-account"
              class="mb-4"
            ></v-text-field>
            
            <!-- 2nd Textfield: Order Type (Select) -->
            <v-select
              v-model="editOrderData.orderType"
              :items="orderTypes"
              label="Order Type"
              required
              variant="outlined"
              density="comfortable"
              prepend-inner-icon="mdi-food-takeout-box"
              class="mb-4"
            ></v-select>
            
            <!-- 3rd Textfield: Total Amount -->
            <v-text-field 
              v-model.number="editOrderData.totalAmount" 
              label="Total Amount ($)" 
              type="number" 
              required
              variant="outlined"
              density="comfortable"
              prepend-inner-icon="mdi-currency-usd"
              class="mb-6"
            ></v-text-field>
            
            <div class="d-flex gap-2">
              <v-btn 
                @click="editOrderDialog = false" 
                variant="outlined" 
                color="grey" 
                class="flex-grow-1"
                rounded="lg"
              >
                Cancel
              </v-btn>
              <v-btn 
                @click="updateOrder()" 
                color="green-darken-2" 
                class="flex-grow-1"
                :loading="updating"
                rounded="lg"
                prepend-icon="mdi-check"
              >
                Update Order
              </v-btn>
            </div>
          </v-form>
        </v-card-text>
      </v-card>
    </v-dialog>

    <!-- VIEW ORDER DIALOG -->
    <v-dialog width="500" v-model="viewOrderDialog">
      <v-card class="rounded-lg">
        <v-toolbar color="blue-darken-2" class="rounded-t-lg">
          <v-toolbar-title class="text-white">
            <v-icon start color="white">mdi-receipt</v-icon>
            Order Details
          </v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon @click="viewOrderDialog = false" color="white" variant="text">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>
        <v-card-text class="pa-6">
          <div class="d-flex align-center mb-6">
            <div class="order-avatar">
              <v-icon size="48" color="coffee-dark">mdi-coffee</v-icon>
            </div>
            <div class="ml-4">
              <div class="text-h5 font-weight-bold">#{{ viewOrderData.orderNumber }}</div>
            </div>
          </div>
          
          <v-divider class="my-4"></v-divider>
          
          <v-list class="bg-transparent">
            <v-list-item class="px-0">
              <template v-slot:prepend>
                <v-icon color="coffee-dark">mdi-account</v-icon>
              </template>
              <v-list-item-title class="font-weight-medium">Customer Name</v-list-item-title>
              <v-list-item-subtitle class="text-subtitle-1">{{ viewOrderData.customerName }}</v-list-item-subtitle>
            </v-list-item>
            
            <v-list-item class="px-0">
              <template v-slot:prepend>
                <v-icon color="coffee-dark">mdi-food-takeout-box</v-icon>
              </template>
              <v-list-item-title class="font-weight-medium">Order Type</v-list-item-title>
              <v-list-item-subtitle>
                <v-chip color="coffee-light" size="small">
                  {{ viewOrderData.orderType }}
                </v-chip>
              </v-list-item-subtitle>
            </v-list-item>
            
            <v-list-item class="px-0">
              <template v-slot:prepend>
                <v-icon color="green">mdi-currency-usd</v-icon>
              </template>
              <v-list-item-title class="font-weight-medium">Total Amount</v-list-item-title>
              <v-list-item-subtitle class="text-subtitle-1 text-green-darken-3 font-weight-bold">
                ${{ viewOrderData.totalAmount?.toFixed(2) }}
              </v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card-text>
      </v-card>
    </v-dialog>

    <!-- Snackbar for notifications -->
    <v-snackbar v-model="snackbar" :color="snackbarColor" location="top right" timeout="3000">
      <div class="d-flex align-center">
        <v-icon class="mr-2">{{ getSnackbarIcon(snackbarColor) }}</v-icon>
        {{ snackbarText }}
      </div>
      <template v-slot:actions>
        <v-btn icon @click="snackbar = false" color="white" variant="text" size="small">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </template>
    </v-snackbar>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const config = useRuntimeConfig()

// Data
const orders = ref([])
const loading = ref(false)
const creating = ref(false)
const updating = ref(false)

// Dialog states
const createOrderDialog = ref(false)
const editOrderDialog = ref(false)
const viewOrderDialog = ref(false)

// Form refs
const createForm = ref(null)
const editForm = ref(null)

// Order data
const orderData = ref({
  customerName: '',
  orderType: 'dine-in',
  totalAmount: 0
})

const editOrderData = ref({})
const viewOrderData = ref({})

// Snackbar
const snackbar = ref(false)
const snackbarColor = ref('')
const snackbarText = ref('')

// Constants
const orderTypes = [
  { title: 'Dine-in', value: 'dine-in' },
  { title: 'Takeaway', value: 'takeaway' },
  { title: 'Delivery', value: 'delivery' }
]

// Table headers
const headers = [
  { title: 'Customer', key: 'customerName', sortable: true },
  { title: 'Type', key: 'orderType', sortable: true },
  { title: 'Total', key: 'totalAmount', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false, align: 'center' },
]

// Computed properties
const dineInCount = computed(() => {
  return orders.value.filter(order => order.orderType === 'dine-in').length
})

const takeawayCount = computed(() => {
  return orders.value.filter(order => order.orderType === 'takeaway').length
})

const deliveryCount = computed(() => {
  return orders.value.filter(order => order.orderType === 'delivery').length
})

// Helper functions
const getSnackbarIcon = (color) => {
  switch(color) {
    case 'success': return 'mdi-check-circle'
    case 'error': return 'mdi-alert-circle'
    case 'warning': return 'mdi-alert'
    default: return 'mdi-information'
  }
}

// API functions - USING SAME PATTERN AS STAFF COMPONENT
const getOrders = async () => {
  loading.value = true
  try {
    // SAME PATTERN: Use config.public.baseUrl
    const res = await $fetch(`${config.public.baseUrl}/api/orders`)
    
    console.log('Orders API response:', res) // Debug
    
    if (res && res.data) {
      // SAME PATTERN: Map the response
      orders.value = res.data.map(order => {
        const attributes = order.attributes || order
        
        return {
          id: order.id,
          documentId: order.documentId || order.id,
          orderNumber: attributes.orderNumber || `ORD${String(order.id).padStart(4, '0')}`,
          customerName: attributes.customerName || '',
          orderType: attributes.orderType || 'dine-in',
          totalAmount: attributes.totalAmount || 0,
          createdAt: attributes.createdAt // Add this if you need it
        }
      })
      
      console.log('Mapped orders:', orders.value) // Debug
    }
  } catch (err) {
    console.log("Error fetching orders:", err)
    showMessage("Error loading orders", "error")
  } finally {
    loading.value = false
  }
}

const createOrder = async () => {
  if (!createForm.value) return
  const { valid } = await createForm.value.validate()
  if (!valid) return
  
  creating.value = true
  try {
    // SAME PATTERN: Create payload with data wrapper
    const payload = { 
      data: { 
        // Remove orderNumber if it's auto-generated in Strapi
        customerName: orderData.value.customerName,
        orderType: orderData.value.orderType,
        totalAmount: parseFloat(orderData.value.totalAmount) // Ensure it's a number
      } 
    }
    
    console.log('Creating order with payload:', payload) // Debug
    
    // SAME PATTERN: Use $fetch with config
    await $fetch(`${config.public.baseUrl}/api/orders`, {
      method: "POST",
      body: payload
    })
    
    showMessage("Order created successfully!", "success")
    getOrders()
    createOrderDialog.value = false
    resetCreateForm()
  } catch (err) {
    console.log("Create error details:", err)
    // Try to get more error details
    if (err.data) {
      console.log("Error data:", err.data)
    }
    if (err.response && err.response._data) {
      console.log("Error response data:", err.response._data)
    }
    
    // If 400 error, try without the data wrapper (some Strapi setups are different)
    if (err.status === 400) {
      console.log('Trying alternative payload structure...')
      try {
        const altPayload = {
          customerName: orderData.value.customerName,
          orderType: orderData.value.orderType,
          totalAmount: parseFloat(orderData.value.totalAmount)
        }
        
        const altResponse = await $fetch(`${config.public.baseUrl}/api/orders`, {
          method: "POST",
          body: altPayload
        })
        
        console.log('Alternative worked:', altResponse)
        showMessage("Order created successfully!", "success")
        getOrders()
        createOrderDialog.value = false
        resetCreateForm()
        return
      } catch (altErr) {
        console.log('Alternative failed:', altErr)
      }
    }
    
    showMessage("Error creating order", "error")
  } finally { 
    creating.value = false 
  }
}

const viewOrder = (order) => {
  viewOrderData.value = { ...order }
  viewOrderDialog.value = true
}

const editOrder = (order) => {
  editOrderData.value = { ...order }
  editOrderDialog.value = true
}

const updateOrder = async () => {
  if (!editForm.value) return
  const { valid } = await editForm.value.validate()
  if (!valid) return
  updating.value = true
  try {
    const id = editOrderData.value.documentId || editOrderData.value.id
    
    // SAME PATTERN: Use data wrapper
    const payload = { 
      data: { 
        customerName: editOrderData.value.customerName,
        orderType: editOrderData.value.orderType,
        totalAmount: parseFloat(editOrderData.value.totalAmount)
      } 
    }
    
    // SAME PATTERN: Use $fetch with config
    await $fetch(`${config.public.baseUrl}/api/orders/${id}`, {
      method: "PUT",
      body: payload
    })
    
    showMessage("Order updated successfully!", "success")
    getOrders()
    editOrderDialog.value = false
  } catch (err) {
    console.log("Update error:", err)
    showMessage("Error updating order", "error")
  } finally { 
    updating.value = false 
  }
}

const deleteOrder = async (order) => {
  if (!confirm(`Delete order "${order.orderNumber}"?`)) return
  try {
    const id = order.documentId || order.id
    // SAME PATTERN: Use $fetch with config
    await $fetch(`${config.public.baseUrl}/api/orders/${id}`, { 
      method: "DELETE" 
    })
    showMessage("Order deleted successfully!", "success")
    getOrders()
  } catch (err) {
    console.log(err)
    showMessage("Error deleting order", "error")
  }
}

const resetCreateForm = () => {
  orderData.value = {
    customerName: '',
    orderType: 'dine-in',
    totalAmount: 0
  }
  if (createForm.value) {
    createForm.value.reset()
  }
}

const showMessage = (msg, color = "success") => {
  snackbarText.value = msg
  snackbarColor.value = color
  snackbar.value = true
}

// Initialize
onMounted(() => {
  getOrders()
})
</script>

<style scoped>
.text-coffee-dark {
  color: #3E2723 !important;
}

.text-coffee-medium {
  color: #6D4037 !important;
}

.text-coffee-light {
  color: #D7CCC8 !important;
}

.bg-coffee-medium {
  background-color: #6D4037 !important;
}

.bg-coffee-light {
  background-color: #FFF8E1 !important;
}

.gap-1 {
  gap: 4px;
}

.gap-2 {
  gap: 8px;
}

.order-avatar {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: linear-gradient(135deg, #FFF8E1 0%, #FFECB3 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.rounded-lg {
  border-radius: 12px !important;
}

.v-data-table {
  border-radius: 12px;
  overflow: hidden;
}

.v-btn--variant-text:hover {
  background-color: rgba(109, 76, 65, 0.1);
}

.v-list-item {
  border-radius: 8px;
  margin: 4px 0;
}

.v-list-item:hover {
  background-color: rgba(0, 0, 0, 0.02);
}
</style>