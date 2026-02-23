<template>
  <div class="container">
    <h1 class="title">Raw Materials</h1>

    <div class="card">
      <form @submit.prevent="handleCreate" class="form">
        <input
          v-model="form.name"
          placeholder="Name"
          class="input"
          required
        />

        <input
          v-model="form.stock"
          type="number"
          placeholder="Stock"
          class="input"
          required
        />

        <button type="submit" class="btn-primary" :disabled="saving">
          <Spinner v-if="saving" />
          <span v-else>Create</span>
        </button>
      </form>
    </div>

    <Spinner v-if="loading" />
    
    <div
      v-else
      v-for="material in materials"
      :key="material.id"
      class="card material-item"
    >
      <span>
        <b>{{ material.name }}</b> — Stock: {{ material.stockQuantity }}
      </span>

      <button @click="selectedId = material.id" class="btn-danger">
        Delete
      </button>
    </div>

    <Modal
      v-if="selectedId"
      title="Remove Material"
      message="Are you sure you want to remove this material?"
      @confirm="confirmDelete"
      @cancel="selectedId = null"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { materialService } from '../services/materialService'
import { useToastStore } from '../stores/toastStore'
import Modal from '../components/Modal.vue'
import Spinner from '../components/Spinner.vue'

const toastStore = useToastStore()

const materials = ref([])
const loading = ref(true)
const saving = ref(false)
const selectedId = ref(null)

const form = ref({
  name: '',
  stock: ''
})

async function loadMaterials() {
  loading.value = true
  try {
    const data = await materialService.getAll()
    materials.value = data
  } finally {
    loading.value = false
  }
}

async function handleCreate() {
  try {
    saving.value = true

    await materialService.create({
      name: form.value.name,
      stockQuantity: Number(form.value.stock)
    })

    form.value = {
      name: '',
      stock: ''
    }

    loadMaterials()
    toastStore.showToast('Material created!')
  } catch (error) {
    toastStore.showToast('Error creating material', 'error')
  } finally {
    saving.value = false
  }
}

async function confirmDelete() {
  try {
    await materialService.delete(selectedId.value)
    toastStore.showToast('Material removed!')
    loadMaterials()
  } catch (error) {
    toastStore.showToast('Error removing material', 'error')
  } finally {
    selectedId.value = null
  }
}

onMounted(() => {
  loadMaterials()
})
</script>

<style scoped>
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.title {
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 30px;
}

.card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  padding: 20px;
  width: 100%;
  transition: 0.2s;
}

.form {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.input {
  padding: 12px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: #0f172a;
  color: #fff;
  flex: 1;
  min-width: 180px;
}

.btn-primary {
  padding: 12px 20px;
  border-radius: 10px;
  border: none;
  background: #2563eb;
  color: white;
  cursor: pointer;
  font-weight: 600;
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.material-item {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.btn-danger {
  padding: 10px 16px;
  border-radius: 10px;
  border: none;
  background: #ef4444;
  color: white;
  cursor: pointer;
  font-weight: 600;
}
</style>
