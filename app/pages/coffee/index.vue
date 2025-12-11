<template>
  <div>
    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h1 class="text-h4 font-weight-bold text-coffee-dark">☕ Coffee Menu</h1>
        <p class="text-subtitle-1 text-coffee-medium">Manage coffee drinks and inventory</p>
      </div>
      <v-btn 
        color="coffee-medium" 
        @click="createCoffeeDialog = true" 
        prepend-icon="mdi-plus"
        rounded="lg"
        size="large"
      >
        Add Coffee
      </v-btn>
    </div>

    <!-- Stats Cards -->
    <v-row class="mb-8">
      <v-col cols="12" md="3">
        <v-card color="coffee-light" class="rounded-lg">
          <v-card-text class="pa-4">
            <div class="d-flex align-center">
              <v-icon color="coffee-dark" size="40" class="mr-3">mdi-coffee</v-icon>
              <div>
                <div class="text-h5 font-weight-bold text-coffee-dark">{{ coffeeCount }}</div>
                <div class="text-caption text-coffee-medium">Coffee Types</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="3">
        <v-card color="coffee-light" class="rounded-lg">
          <v-card-text class="pa-4">
            <div class="d-flex align-center">
              <v-icon color="coffee-dark" size="40" class="mr-3">mdi-cookie</v-icon>
              <div>
                <div class="text-h5 font-weight-bold text-coffee-dark">{{ pastryCount }}</div>
                <div class="text-caption text-coffee-medium">Pastries</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="3">
        <v-card color="coffee-light" class="rounded-lg">
          <v-card-text class="pa-4">
            <div class="d-flex align-center">
              <v-icon color="coffee-dark" size="40" class="mr-3">mdi-alert</v-icon>
              <div>
                <div class="text-h5 font-weight-bold text-coffee-dark">{{ lowStockCount }}</div>
                <div class="text-caption text-coffee-medium">Low Stock</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="3">
        <v-card color="coffee-medium" class="rounded-lg">
          <v-card-text class="pa-4">
            <div class="d-flex align-center">
              <v-icon color="white" size="40" class="mr-3">mdi-currency-usd</v-icon>
              <div>
                <div class="text-h5 font-weight-bold text-white">${{ totalValue }}</div>
                <div class="text-caption text-coffee-light">Inventory Value</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Coffee Table -->
    <v-card class="pa-4 rounded-lg" elevation="2">
      <v-card-title class="pa-0 pb-4">
        <div class="d-flex align-center">
          <v-icon color="coffee-dark" class="mr-2">mdi-menu</v-icon>
          <span class="text-h6">Coffee Items</span>
          <v-chip color="coffee-light" text-color="coffee-dark" class="ml-3" size="small">
            {{ coffees.length }} items
          </v-chip>
        </div>
      </v-card-title>
      
      <v-data-table 
        :items="coffees" 
        :headers="headers" 
        :loading="loading"
        class="elevation-1 rounded-lg"
      >
        <template v-slot:loading>
          <div class="text-center py-8">
            <v-progress-circular indeterminate color="coffee-dark" size="48"></v-progress-circular>
            <div class="mt-4 text-subtitle-1">Loading coffee menu...</div>
          </div>
        </template>
        
        <template v-slot:[`item.price`]="{ item }">
          <div class="font-weight-bold text-coffee-dark">
            ${{ item.price }}
          </div>
        </template>
        
        <template v-slot:[`item.stock`]="{ item }">
          <v-chip 
            :color="getStockColor(item.stock)" 
            size="small"
            :variant="item.stock > 10 ? 'flat' : 'outlined'"
            class="font-weight-medium"
          >
            <v-icon start small>{{ getStockIcon(item.stock) }}</v-icon>
            {{ item.stock }}
          </v-chip>
        </template>
        
        <template v-slot:[`item.createdAt`]="{ item }">
          <div class="text-caption text-medium-emphasis">
            {{ formatDate(item.createdAt) }}
          </div>
        </template>
        
        <template v-slot:[`item.actions`]="{ item }">
          <div class="d-flex gap-1">
            <v-btn 
              icon="mdi-eye-outline" 
              color="blue" 
              size="small" 
              variant="text"
              @click="viewCoffee(item)"
              title="View"
            ></v-btn>
            <v-btn 
              icon="mdi-pencil-outline" 
              color="green" 
              size="small" 
              variant="text"
              @click="editCoffee(item)"
              title="Edit"
            ></v-btn>
            <v-btn 
              icon="mdi-delete-outline" 
              color="red" 
              size="small" 
              variant="text"
              @click="deleteCoffee(item)"
              title="Delete"
            ></v-btn>
          </div>
        </template>
      </v-data-table>
    </v-card>

    <!-- CREATE DIALOG - No Description -->
    <v-dialog width="500" v-model="createCoffeeDialog" persistent>
      <v-card class="rounded-lg">
        <v-toolbar color="coffee-medium" class="rounded-t-lg">
          <v-toolbar-title class="text-white">
            <v-icon start color="white">mdi-plus</v-icon>
            Add Coffee Item
          </v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon @click="createCoffeeDialog = false" color="white" variant="text">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>
        <v-card-text class="pa-6">
          <v-form class="pt-3 pb-2" ref="createForm">
            <!-- 1st Textfield: Item Name -->
            <v-text-field 
              v-model="coffeeTitle" 
              label="Item Name" 
              required
              variant="outlined"
              density="comfortable"
              prepend-inner-icon="mdi-coffee"
              class="mb-4"
            ></v-text-field>
            
            <!-- 2nd Textfield: Category (Select) -->
            <v-select
              v-model="coffeeCategory"
              :items="categories"
              label="Category"
              required
              variant="outlined"
              density="comfortable"
              prepend-inner-icon="mdi-tag"
              class="mb-4"
            ></v-select>
            
            <!-- 3rd & 4th Textfields: Price and Stock -->
            <v-row>
              <v-col cols="6">
                <v-text-field 
                  v-model.number="coffeePrice" 
                  label="Price ($)" 
                  type="number" 
                  required
                  variant="outlined"
                  density="comfortable"
                  prepend-inner-icon="mdi-currency-usd"
                  class="mb-4"
                ></v-text-field>
              </v-col>
              <v-col cols="6">
                <v-text-field 
                  v-model.number="coffeeStock" 
                  label="Stock" 
                  type="number" 
                  required
                  variant="outlined"
                  density="comfortable"
                  prepend-inner-icon="mdi-package"
                  class="mb-6"
                ></v-text-field>
              </v-col>
            </v-row>
            
            <div class="d-flex gap-2">
              <v-btn 
                @click="createCoffeeDialog = false" 
                variant="outlined" 
                color="grey" 
                class="flex-grow-1"
                rounded="lg"
              >
                Cancel
              </v-btn>
              <v-btn 
                @click="createCoffee()" 
                color="coffee-medium" 
                class="flex-grow-1"
                :loading="creating"
                rounded="lg"
                prepend-icon="mdi-check"
              >
                Add Item
              </v-btn>
            </div>
          </v-form>
        </v-card-text>
      </v-card>
    </v-dialog>

    <!-- EDIT DIALOG - No Description -->
    <v-dialog width="500" v-model="editCoffeeDialog" persistent>
      <v-card class="rounded-lg">
        <v-toolbar color="green-darken-2" class="rounded-t-lg">
          <v-toolbar-title class="text-white">
            <v-icon start color="white">mdi-pencil</v-icon>
            Edit Coffee Item
          </v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon @click="editCoffeeDialog = false" color="white" variant="text">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>
        <v-card-text class="pa-6">
          <v-form class="pt-3 pb-2" ref="editForm">
            <!-- 1st Textfield: Item Name -->
            <v-text-field 
              v-model="editCoffeeData.title" 
              label="Item Name" 
              required
              variant="outlined"
              density="comfortable"
              prepend-inner-icon="mdi-coffee"
              class="mb-4"
            ></v-text-field>
            
            <!-- 2nd Textfield: Category (Select) -->
            <v-select
              v-model="editCoffeeData.category"
              :items="categories"
              label="Category"
              required
              variant="outlined"
              density="comfortable"
              prepend-inner-icon="mdi-tag"
              class="mb-4"
            ></v-select>
            
            <!-- 3rd & 4th Textfields: Price and Stock -->
            <v-row>
              <v-col cols="6">
                <v-text-field 
                  v-model.number="editCoffeeData.price" 
                  label="Price ($)" 
                  type="number" 
                  required
                  variant="outlined"
                  density="comfortable"
                  prepend-inner-icon="mdi-currency-usd"
                  class="mb-4"
                ></v-text-field>
              </v-col>
              <v-col cols="6">
                <v-text-field 
                  v-model.number="editCoffeeData.stock" 
                  label="Stock" 
                  type="number" 
                  required
                  variant="outlined"
                  density="comfortable"
                  prepend-inner-icon="mdi-package"
                  class="mb-6"
                ></v-text-field>
              </v-col>
            </v-row>
            
            <div class="d-flex gap-2">
              <v-btn 
                @click="editCoffeeDialog = false" 
                variant="outlined" 
                color="grey" 
                class="flex-grow-1"
                rounded="lg"
              >
                Cancel
              </v-btn>
              <v-btn 
                @click="updateCoffee()" 
                color="green-darken-2" 
                class="flex-grow-1"
                :loading="updating"
                rounded="lg"
                prepend-icon="mdi-check"
              >
                Update Item
              </v-btn>
            </div>
          </v-form>
        </v-card-text>
      </v-card>
    </v-dialog>

    <!-- VIEW DIALOG - No Description -->
    <v-dialog width="500" v-model="viewCoffeeDialog">
      <v-card class="rounded-lg">
        <v-toolbar color="blue-darken-2" class="rounded-t-lg">
          <v-toolbar-title class="text-white">
            <v-icon start color="white">mdi-information</v-icon>
            Coffee Item Details
          </v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon @click="viewCoffeeDialog = false" color="white" variant="text">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>
        <v-card-text class="pa-6">
          <div class="d-flex align-center mb-6">
            <div class="coffee-avatar">
              <v-icon size="48" color="coffee-dark">mdi-coffee</v-icon>
            </div>
            <div class="ml-4">
              <div class="text-h5 font-weight-bold">{{ viewCoffeeData.title }}</div>
              <v-chip color="coffee-light" text-color="coffee-dark" size="small">
                {{ viewCoffeeData.category }}
              </v-chip>
            </div>
          </div>
          
          <v-divider class="my-4"></v-divider>
          
          <v-list class="bg-transparent">
            <v-list-item class="px-0">
              <template v-slot:prepend>
                <v-icon color="coffee-dark">mdi-coffee</v-icon>
              </template>
              <v-list-item-title class="font-weight-medium">Item Name</v-list-item-title>
              <v-list-item-subtitle class="text-subtitle-1">{{ viewCoffeeData.title }}</v-list-item-subtitle>
            </v-list-item>
            
            <v-list-item class="px-0">
              <template v-slot:prepend>
                <v-icon color="coffee-dark">mdi-tag</v-icon>
              </template>
              <v-list-item-title class="font-weight-medium">Category</v-list-item-title>
              <v-list-item-subtitle>
                <v-chip color="coffee-light" size="small">
                  {{ viewCoffeeData.category }}
                </v-chip>
              </v-list-item-subtitle>
            </v-list-item>
            
            <v-list-item class="px-0">
              <template v-slot:prepend>
                <v-icon color="green">mdi-currency-usd</v-icon>
              </template>
              <v-list-item-title class="font-weight-medium">Price</v-list-item-title>
              <v-list-item-subtitle class="text-subtitle-1 text-green-darken-3 font-weight-bold">
                ${{ viewCoffeeData.price }}
              </v-list-item-subtitle>
            </v-list-item>
            
            <v-list-item class="px-0">
              <template v-slot:prepend>
                <v-icon :color="getStockColor(viewCoffeeData.stock)">{{ getStockIcon(viewCoffeeData.stock) }}</v-icon>
              </template>
              <v-list-item-title class="font-weight-medium">Stock Level</v-list-item-title>
              <v-list-item-subtitle>
                <v-chip :color="getStockColor(viewCoffeeData.stock)" size="small" variant="flat">
                  {{ viewCoffeeData.stock }} units
                </v-chip>
              </v-list-item-subtitle>
            </v-list-item>
            
            <v-list-item class="px-0">
              <template v-slot:prepend>
                <v-icon color="grey">mdi-calendar</v-icon>
              </template>
              <v-list-item-title class="font-weight-medium">Date Added</v-list-item-title>
              <v-list-item-subtitle class="text-subtitle-1">{{ formatDate(viewCoffeeData.createdAt) }}</v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card-text>
      </v-card>
    </v-dialog>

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
const config = useRuntimeConfig()

const coffees = ref([])
const loading = ref(false)
const creating = ref(false)
const updating = ref(false)

const createCoffeeDialog = ref(false)
const editCoffeeDialog = ref(false)
const viewCoffeeDialog = ref(false)

const createForm = ref(null)
const editForm = ref(null)
const coffeeTitle = ref("")
const coffeeCategory = ref("Coffee")
const coffeePrice = ref(0)
const coffeeStock = ref(0)
const editCoffeeData = ref({})
const viewCoffeeData = ref({})

const snackbar = ref(false)
const snackbarColor = ref("")
const snackbarText = ref("")

const categories = ['Coffee', 'Tea', 'Pastry', 'Sandwich', 'Cold Brew', 'Specialty', 'Snack']

const headers = [
  { title: "Item Name", key: "title", sortable: true },
  { title: "Category", key: "category", sortable: true },
  { title: "Price", key: "price", sortable: true },
  { title: "Stock", key: "stock", sortable: true },
  { title: "Date Added", key: "createdAt", sortable: true },
  { title: "Actions", key: "actions", sortable: false, align: "center" },
]

// Computed properties
const coffeeCount = computed(() => {
  return coffees.value.filter(c => c.category === 'Coffee').length
})

const pastryCount = computed(() => {
  return coffees.value.filter(c => c.category === 'Pastry').length
})

const lowStockCount = computed(() => {
  return coffees.value.filter(c => c.stock < 10).length
})

const totalValue = computed(() => {
  return coffees.value.reduce((sum, c) => sum + (c.price * c.stock), 0).toFixed(2)
})

// Helper functions
const getStockColor = (stock) => {
  if (stock === 0) return 'red'
  if (stock < 5) return 'orange'
  if (stock < 10) return 'yellow'
  return 'green'
}

const getStockIcon = (stock) => {
  if (stock === 0) return 'mdi-alert-circle'
  if (stock < 5) return 'mdi-alert'
  if (stock < 10) return 'mdi-information'
  return 'mdi-check-circle'
}

const getSnackbarIcon = (color) => {
  switch(color) {
    case 'success': return 'mdi-check-circle'
    case 'error': return 'mdi-alert-circle'
    case 'warning': return 'mdi-alert'
    default: return 'mdi-information'
  }
}

const formatDate = (dateString) => {
  if (!dateString) return 'N/A'
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

// GET COFFEES - Map Strapi fields to local fields
const getCoffees = async () => {
  loading.value = true
  try {
    // IMPORTANT: Use the base URL from runtime config like in the sample
    const res = await $fetch(`${config.public.baseUrl}/api/coffees`)
    console.log('API Response:', res) // Debug log
    
    if (res && res.data) {
      coffees.value = res.data.map(c => {
        const attributes = c.attributes || c; // Handle Strapi v4 format
        
        return {
          id: c.id,
          documentId: c.documentId || c.id, // For Strapi compatibility
          title: attributes.title || attributes.name || 'No Title',
          category: attributes.category || 'Coffee',
          price: attributes.price || 0,
          stock: attributes.stock || 0,
          createdAt: attributes.createdAt || c.createdAt
        }
      })
      console.log('Mapped Coffees:', coffees.value) // Debug log
    }
  } catch (err) {
    console.log("Error fetching coffees:", err)
    showMessage("Error loading coffee items", "error")
  } finally {
    loading.value = false
  }
}

// CREATE COFFEE - Map local fields to Strapi fields
const createCoffee = async () => {
  if (!createForm.value) return
  const { valid } = await createForm.value.validate()
  if (!valid) return
  creating.value = true
  try {
    // Map to Strapi field names
    const payload = { 
      data: { 
        title: coffeeTitle.value,
        category: coffeeCategory.value,
        price: coffeePrice.value, 
        stock: coffeeStock.value 
      } 
    }
    
    console.log('Create payload:', payload) // Debug log
    
    const response = await $fetch(`${config.public.baseUrl}/api/coffees`, {
      method: "POST",
      body: payload
    })
    
    console.log('Create response:', response) // Debug log
    
    showMessage("Coffee item added!", "success")
    getCoffees()
    createCoffeeDialog.value = false
    resetCreateForm()
  } catch (err) {
    console.log("Create error:", err)
    showMessage("Error creating coffee item", "error")
  } finally { 
    creating.value = false 
  }
}

// VIEW COFFEE
const viewCoffee = (coffee) => {
  viewCoffeeData.value = { ...coffee }
  viewCoffeeDialog.value = true
}

// EDIT COFFEE
const editCoffee = (coffee) => {
  editCoffeeData.value = { ...coffee }
  editCoffeeDialog.value = true
}

// UPDATE COFFEE - Map local fields to Strapi fields
const updateCoffee = async () => {
  if (!editForm.value) return
  const { valid } = await editForm.value.validate()
  if (!valid) return
  updating.value = true
  try {
    const id = editCoffeeData.value.documentId || editCoffeeData.value.id
    
    // Map to Strapi field names
    const payload = { 
      data: { 
        title: editCoffeeData.value.title,
        category: editCoffeeData.value.category,
        price: editCoffeeData.value.price, 
        stock: editCoffeeData.value.stock 
      } 
    }
    
    console.log('Update payload:', payload) // Debug log
    
    const response = await $fetch(`${config.public.baseUrl}/api/coffees/${id}`, {
      method: "PUT",
      body: payload
    })
    
    console.log('Update response:', response) // Debug log
    
    showMessage("Coffee item updated!", "success")
    getCoffees()
    editCoffeeDialog.value = false
  } catch (err) {
    console.log("Update error:", err)
    showMessage("Error updating coffee item", "error")
  } finally { 
    updating.value = false 
  }
}

// DELETE COFFEE
const deleteCoffee = async (coffee) => {
  if (!confirm(`Delete "${coffee.title}"?`)) return
  try {
    const id = coffee.documentId || coffee.id
    await $fetch(`${config.public.baseUrl}/api/coffees/${id}`, { method: "DELETE" })
    showMessage("Coffee item deleted!", "success")
    getCoffees()
  } catch (err) {
    console.log(err)
    showMessage("Error deleting coffee item", "error")
  }
}

const resetCreateForm = () => {
  coffeeTitle.value = ""
  coffeeCategory.value = "Coffee"
  coffeePrice.value = 0
  coffeeStock.value = 0
  createForm.value?.reset()
}

const showMessage = (msg, color = "success") => {
  snackbarText.value = msg
  snackbarColor.value = color
  snackbar.value = true
}

onMounted(() => getCoffees())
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

.coffee-avatar {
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