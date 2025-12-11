<template>
  <div>
    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h1 class="text-h4 font-weight-bold text-coffee-dark">👥 Staff Management</h1>
        <p class="text-subtitle-1 text-coffee-medium">Manage coffee shop team members</p>
      </div>
      <v-btn 
        color="coffee-medium" 
        @click="createStaffDialog = true" 
        prepend-icon="mdi-plus"
        rounded="lg"
        size="large"
      >
        Add Staff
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
                <div class="text-h5 font-weight-bold text-coffee-dark">{{ baristaCount }}</div>
                <div class="text-caption text-coffee-medium">Baristas</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="3">
        <v-card color="coffee-light" class="rounded-lg">
          <v-card-text class="pa-4">
            <div class="d-flex align-center">
              <v-icon color="coffee-dark" size="40" class="mr-3">mdi-account-tie</v-icon>
              <div>
                <div class="text-h5 font-weight-bold text-coffee-dark">{{ managerCount }}</div>
                <div class="text-caption text-coffee-medium">Managers</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="3">
        <v-card color="coffee-light" class="rounded-lg">
          <v-card-text class="pa-4">
            <div class="d-flex align-center">
              <v-icon color="coffee-dark" size="40" class="mr-3">mdi-cash-register</v-icon>
              <div>
                <div class="text-h5 font-weight-bold text-coffee-dark">{{ cashierCount }}</div>
                <div class="text-caption text-coffee-medium">Cashiers</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="3">
        <v-card color="coffee-medium" class="rounded-lg">
          <v-card-text class="pa-4">
            <div class="d-flex align-center">
              <v-icon color="white" size="40" class="mr-3">mdi-account-group</v-icon>
              <div>
                <div class="text-h5 font-weight-bold text-white">{{ staff.length }}</div>
                <div class="text-caption text-coffee-light">Total Staff</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Staff Table -->
    <v-card class="pa-4 rounded-lg" elevation="2">
      <v-card-title class="pa-0 pb-4">
        <div class="d-flex align-center">
          <v-icon color="coffee-dark" class="mr-2">mdi-account-group</v-icon>
          <span class="text-h6">Team Members</span>
          <v-chip color="coffee-light" text-color="coffee-dark" class="ml-3" size="small">
            {{ staff.length }} members
          </v-chip>
        </div>
      </v-card-title>
      
      <v-data-table 
        :items="staff" 
        :headers="headers" 
        :loading="loading"
        class="elevation-1 rounded-lg"
      >
        <template v-slot:loading>
          <div class="text-center py-8">
            <v-progress-circular indeterminate color="coffee-dark" size="48"></v-progress-circular>
            <div class="mt-4 text-subtitle-1">Loading staff...</div>
          </div>
        </template>
        
        <template v-slot:[`item.email`]="{ item }">
          <div class="text-caption">
            <v-icon size="small" color="grey" class="mr-1">mdi-email</v-icon>
            {{ item.email }}
          </div>
        </template>
        
        <template v-slot:[`item.phone`]="{ item }">
          <div class="text-caption">
            <v-icon size="small" color="grey" class="mr-1">mdi-phone</v-icon>
            {{ formatPhone(item.phone) }}
          </div>
        </template>
        
        <template v-slot:[`item.role`]="{ item }">
          <v-chip 
            :color="getRoleColor(item.role)" 
            size="small"
            :variant="item.role === 'admin' ? 'flat' : 'outlined'"
            class="font-weight-medium"
          >
            <v-icon start small>{{ getRoleIcon(item.role) }}</v-icon>
            {{ item.role }}
          </v-chip>
        </template>
        
        <template v-slot:[`item.actions`]="{ item }">
          <div class="d-flex gap-1">
            <v-btn 
              icon="mdi-eye-outline" 
              color="blue" 
              size="small" 
              variant="text"
              @click="viewStaff(item)"
              title="View"
            ></v-btn>
            <v-btn 
              icon="mdi-pencil-outline" 
              color="green" 
              size="small" 
              variant="text"
              @click="editStaff(item)"
              title="Edit"
            ></v-btn>
            <v-btn 
              icon="mdi-delete-outline" 
              color="red" 
              size="small" 
              variant="text"
              @click="deleteStaff(item)"
              title="Delete"
            ></v-btn>
          </div>
        </template>
      </v-data-table>
    </v-card>

    <!-- CREATE DIALOG - 4 Textfields -->
    <v-dialog width="500" v-model="createStaffDialog" persistent>
      <v-card class="rounded-lg">
        <v-toolbar color="coffee-medium" class="rounded-t-lg">
          <v-toolbar-title class="text-white">
            <v-icon start color="white">mdi-plus</v-icon>
            Add Staff Member
          </v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon @click="createStaffDialog = false" color="white" variant="text">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>
        <v-card-text class="pa-6">
          <v-form class="pt-3 pb-2" ref="createForm">
            <!-- 1st Textfield: Name -->
            <v-text-field 
              v-model="staffData.name" 
              label="Full Name" 
              required
              variant="outlined"
              density="comfortable"
              prepend-inner-icon="mdi-account"
              class="mb-4"
            ></v-text-field>
            
            <!-- 2nd Textfield: Email -->
            <v-text-field 
              v-model="staffData.email" 
              label="Email Address" 
              type="email" 
              required
              variant="outlined"
              density="comfortable"
              prepend-inner-icon="mdi-email"
              class="mb-4"
            ></v-text-field>
            
            <!-- 3rd Textfield: Role (Select) -->
            <v-select
              v-model="staffData.role"
              :items="coffeeRoles"
              label="Role"
              required
              variant="outlined"
              density="comfortable"
              prepend-inner-icon="mdi-shield-account"
              class="mb-4"
            ></v-select>
            
            <!-- 4th Textfield: Phone -->
            <v-text-field 
              v-model.number="staffData.phone" 
              label="Phone Number" 
              type="number"
              variant="outlined"
              density="comfortable"
              prepend-inner-icon="mdi-phone"
              class="mb-6"
            ></v-text-field>
            
            <div class="d-flex gap-2">
              <v-btn 
                @click="createStaffDialog = false" 
                variant="outlined" 
                color="grey" 
                class="flex-grow-1"
                rounded="lg"
              >
                Cancel
              </v-btn>
              <v-btn 
                @click="createStaff()" 
                color="coffee-medium" 
                class="flex-grow-1"
                :loading="creating"
                rounded="lg"
                prepend-icon="mdi-check"
              >
                Add Staff
              </v-btn>
            </div>
          </v-form>
        </v-card-text>
      </v-card>
    </v-dialog>

    <!-- EDIT DIALOG - 4 Textfields -->
    <v-dialog width="500" v-model="editStaffDialog" persistent>
      <v-card class="rounded-lg">
        <v-toolbar color="green-darken-2" class="rounded-t-lg">
          <v-toolbar-title class="text-white">
            <v-icon start color="white">mdi-pencil</v-icon>
            Edit Staff Member
          </v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon @click="editStaffDialog = false" color="white" variant="text">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>
        <v-card-text class="pa-6">
          <v-form class="pt-3 pb-2" ref="editForm">
            <!-- 1st Textfield: Name -->
            <v-text-field 
              v-model="editStaffData.name" 
              label="Full Name" 
              required
              variant="outlined"
              density="comfortable"
              prepend-inner-icon="mdi-account"
              class="mb-4"
            ></v-text-field>
            
            <!-- 2nd Textfield: Email -->
            <v-text-field 
              v-model="editStaffData.email" 
              label="Email Address" 
              type="email" 
              required
              variant="outlined"
              density="comfortable"
              prepend-inner-icon="mdi-email"
              class="mb-4"
            ></v-text-field>
            
            <!-- 3rd Textfield: Role (Select) -->
            <v-select
              v-model="editStaffData.role"
              :items="coffeeRoles"
              label="Role"
              required
              variant="outlined"
              density="comfortable"
              prepend-inner-icon="mdi-shield-account"
              class="mb-4"
            ></v-select>
            
            <!-- 4th Textfield: Phone -->
            <v-text-field 
              v-model.number="editStaffData.phone" 
              label="Phone Number" 
              type="number"
              variant="outlined"
              density="comfortable"
              prepend-inner-icon="mdi-phone"
              class="mb-6"
            ></v-text-field>
            
            <div class="d-flex gap-2">
              <v-btn 
                @click="editStaffDialog = false" 
                variant="outlined" 
                color="grey" 
                class="flex-grow-1"
                rounded="lg"
              >
                Cancel
              </v-btn>
              <v-btn 
                @click="updateStaff()" 
                color="green-darken-2" 
                class="flex-grow-1"
                :loading="updating"
                rounded="lg"
                prepend-icon="mdi-check"
              >
                Update Staff
              </v-btn>
            </div>
          </v-form>
        </v-card-text>
      </v-card>
    </v-dialog>

    <!-- VIEW DIALOG -->
    <v-dialog width="500" v-model="viewStaffDialog">
      <v-card class="rounded-lg">
        <v-toolbar color="blue-darken-2" class="rounded-t-lg">
          <v-toolbar-title class="text-white">
            <v-icon start color="white">mdi-information</v-icon>
            Staff Details
          </v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon @click="viewStaffDialog = false" color="white" variant="text">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>
        <v-card-text class="pa-6">
          <div class="d-flex align-center mb-6">
            <div class="staff-avatar">
              <v-icon size="48" color="coffee-dark">{{ getRoleIcon(viewStaffData.role) }}</v-icon>
            </div>
            <div class="ml-4">
              <div class="text-h5 font-weight-bold">{{ viewStaffData.name }}</div>
              <v-chip color="coffee-light" text-color="coffee-dark" size="small">
                {{ viewStaffData.role }}
              </v-chip>
            </div>
          </div>
          
          <v-divider class="my-4"></v-divider>
          
          <v-list class="bg-transparent">
            <v-list-item class="px-0">
              <template v-slot:prepend>
                <v-icon color="coffee-dark">mdi-account</v-icon>
              </template>
              <v-list-item-title class="font-weight-medium">Full Name</v-list-item-title>
              <v-list-item-subtitle class="text-subtitle-1">{{ viewStaffData.name }}</v-list-item-subtitle>
            </v-list-item>
            
            <v-list-item class="px-0">
              <template v-slot:prepend>
                <v-icon color="coffee-dark">mdi-email</v-icon>
              </template>
              <v-list-item-title class="font-weight-medium">Email</v-list-item-title>
              <v-list-item-subtitle class="text-subtitle-1">{{ viewStaffData.email }}</v-list-item-subtitle>
            </v-list-item>
            
            <v-list-item class="px-0">
              <template v-slot:prepend>
                <v-icon :color="getRoleColor(viewStaffData.role)">{{ getRoleIcon(viewStaffData.role) }}</v-icon>
              </template>
              <v-list-item-title class="font-weight-medium">Role</v-list-item-title>
              <v-list-item-subtitle>
                <v-chip :color="getRoleColor(viewStaffData.role)" size="small" variant="flat">
                  {{ viewStaffData.role }}
                </v-chip>
              </v-list-item-subtitle>
            </v-list-item>
            
            <v-list-item class="px-0">
              <template v-slot:prepend>
                <v-icon color="coffee-dark">mdi-phone</v-icon>
              </template>
              <v-list-item-title class="font-weight-medium">Phone</v-list-item-title>
              <v-list-item-subtitle class="text-subtitle-1">{{ viewStaffData.phone ? viewStaffData.phone : 'Not provided' }}</v-list-item-subtitle>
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
import { ref, computed } from 'vue'

const config = useRuntimeConfig() // ADD THIS

const staff = ref([])
const loading = ref(false)
const creating = ref(false)
const updating = ref(false)

const createStaffDialog = ref(false)
const editStaffDialog = ref(false)
const viewStaffDialog = ref(false)

const createForm = ref(null)
const editForm = ref(null)
const staffData = ref({
  name: "",
  email: "",
  role: "barista",
  phone: null
})
const editStaffData = ref({})
const viewStaffData = ref({})

const snackbar = ref(false)
const snackbarColor = ref("")
const snackbarText = ref("")

const coffeeRoles = ["barista", "manager", "cashier", "cleaner", "supervisor", "admin"]
const headers = [
  { title: "Name", key: "name", sortable: true },
  { title: "Email", key: "email", sortable: true },
  { title: "Role", key: "role", sortable: true },
  { title: "Phone", key: "phone", sortable: true },
  { title: "Actions", key: "actions", sortable: false, align: "center" },
]

// Computed properties
const baristaCount = computed(() => {
  return staff.value.filter(member => member.role === 'barista').length
})

const managerCount = computed(() => {
  return staff.value.filter(member => member.role === 'manager').length
})

const cashierCount = computed(() => {
  return staff.value.filter(member => member.role === 'cashier').length
})

// Helper functions
const getRoleColor = (role) => {
  const colors = {
    'barista': '#6D4C41',
    'manager': '#4CAF50',
    'cashier': '#2196F3',
    'cleaner': '#FF9800',
    'supervisor': '#9C27B0',
    'admin': '#F44336'
  }
  return colors[role] || '#6D4C41'
}

const getRoleIcon = (role) => {
  const icons = {
    'barista': 'mdi-coffee',
    'manager': 'mdi-account-tie',
    'cashier': 'mdi-cash-register',
    'cleaner': 'mdi-broom',
    'supervisor': 'mdi-shield-account',
    'admin': 'mdi-shield-crown'
  }
  return icons[role] || 'mdi-account'
}

const getSnackbarIcon = (color) => {
  switch(color) {
    case 'success': return 'mdi-check-circle'
    case 'error': return 'mdi-alert-circle'
    case 'warning': return 'mdi-alert'
    default: return 'mdi-information'
  }
}

const formatPhone = (phone) => {
  if (!phone && phone !== 0) return 'N/A'
  return phone.toString()
}

// GET STAFF - Using customers API
const getStaff = async () => {
  loading.value = true
  try {
    // CHANGED: Use same pattern as coffee component
    const res = await $fetch(`${config.public.baseUrl}/api/customers`)
    
    if (res && res.data) {
      staff.value = res.data.map(staffMember => {
        const attributes = staffMember.attributes || staffMember
        
        return {
          id: staffMember.id,
          name: attributes.name || '',
          email: attributes.email || '',
          role: attributes.role || 'barista',
          phone: attributes.phone || null,
          createdAt: attributes.createdAt
        }
      })
    }
  } catch (err) {
    console.log("Error fetching staff:", err)
    showMessage("Error loading staff", "error")
  } finally {
    loading.value = false
  }
}

// CREATE STAFF - Using customers API
const createStaff = async () => {
  if (!createForm.value) return
  const { valid } = await createForm.value.validate()
  if (!valid) return
  creating.value = true
  try {
    const payload = { 
      data: { 
        name: staffData.value.name,
        email: staffData.value.email,
        role: staffData.value.role,
        phone: staffData.value.phone ? parseInt(staffData.value.phone) : null
      } 
    }
    
    // CHANGED: Use same pattern as coffee component
    await $fetch(`${config.public.baseUrl}/api/customers`, {
      method: "POST",
      body: payload
    })
    
    showMessage("Staff member added!", "success")
    getStaff()
    createStaffDialog.value = false
    resetCreateForm()
  } catch (err) {
    console.log("Create error:", err)
    showMessage("Error adding staff", "error")
  } finally { 
    creating.value = false 
  }
}

// VIEW STAFF
const viewStaff = (member) => {
  viewStaffData.value = { ...member }
  viewStaffDialog.value = true
}

// EDIT STAFF
const editStaff = (member) => {
  editStaffData.value = { ...member }
  editStaffDialog.value = true
}

// UPDATE STAFF - Using customers API
const updateStaff = async () => {
  if (!editForm.value) return
  const { valid } = await editForm.value.validate()
  if (!valid) return
  updating.value = true
  try {
    const id = editStaffData.value.id
    
    const payload = { 
      data: { 
        name: editStaffData.value.name,
        email: editStaffData.value.email,
        role: editStaffData.value.role,
        phone: editStaffData.value.phone ? parseInt(editStaffData.value.phone) : null
      } 
    }
    
    // CHANGED: Use same pattern as coffee component
    await $fetch(`${config.public.baseUrl}/api/customers/${id}`, {
      method: "PUT",
      body: payload
    })
    
    showMessage("Staff member updated!", "success")
    getStaff()
    editStaffDialog.value = false
  } catch (err) {
    console.log("Update error:", err)
    showMessage("Error updating staff", "error")
  } finally { 
    updating.value = false 
  }
}

// DELETE STAFF - Using customers API
const deleteStaff = async (member) => {
  if (!confirm(`Delete "${member.name}"?`)) return
  try {
    const id = member.id
    // CHANGED: Use same pattern as coffee component
    await $fetch(`${config.public.baseUrl}/api/customers/${id}`, { method: "DELETE" })
    showMessage("Staff member deleted!", "success")
    getStaff()
  } catch (err) {
    console.log(err)
    showMessage("Error deleting staff", "error")
  }
}

const resetCreateForm = () => {
  staffData.value = {
    name: "",
    email: "",
    role: "barista",
    phone: null
  }
  createForm.value?.reset()
}

const showMessage = (msg, color = "success") => {
  snackbarText.value = msg
  snackbarColor.value = color
  snackbar.value = true
}

onMounted(() => getStaff())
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

.staff-avatar {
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