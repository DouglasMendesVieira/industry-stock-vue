<template>
  <div class="container">
    <h1 class="title">Associate Material to Product</h1>

    <div class="card">
      <form @submit.prevent="associate" class="form">
        <select
          v-model="form.productId"
          class="input"
          required
        >
          <option value="">Select Product</option>
          <option
            v-for="product in products"
            :key="product.id"
            :value="product.id"
          >
            {{ product.name }}
          </option>
        </select>

        <select
          v-model="form.rawMaterialId"
          class="input"
          required
        >
          <option value="">Select Material</option>
          <option
            v-for="material in materials"
            :key="material.id"
            :value="material.id"
          >
            {{ material.name }}
          </option>
        </select>

        <input
          v-model="form.quantity"
          type="number"
          placeholder="Quantity"
          class="input"
          required
        />

        <button type="submit" class="btn-primary" :disabled="loading">
          {{ loading ? 'Associating...' : 'Associate' }}
        </button>
      </form>
    </div>

    <div v-if="form.productId" class="card linked-section">
      <h2 class="section-title">Materials linked to this product</h2>

      <div v-if="linked.length === 0" class="empty-state">
        Nothing here yet 🚀
      </div>

      <div
        v-for="item in linked"
        :key="item.id"
        class="linked-item"
      >
        <span>
          <b>{{ item.rawMaterial.name }}</b> — Quantity: {{ item.quantity }}
        </span>

        <button @click="confirmId = item.id" class="btn-danger">
          Remove
        </button>
      </div>
    </div>

    <Modal
      v-if="confirmId"
      title="Remove Material"
      message="Are you sure you want to remove this material?"
      @confirm="remove"
      @cancel="confirmId = null"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { api } from '../api/api'
import { useToastStore } from '../stores/toastStore'
import { getErrorMessage } from '../utils/errorHandler'
import Modal from '../components/Modal.vue'

const toastStore = useToastStore()

const products = ref([])
const materials = ref([])
const linked = ref([])
const confirmId = ref(null)
const loading = ref(false)

const form = ref({
  productId: '',
  rawMaterialId: '',
  quantity: ''
})

async function loadData() {
  try {
    const [p, m] = await Promise.all([
      api.get('/products'),
      api.get('/raw-materials')
    ])

    products.value = p.data
    materials.value = m.data
  } catch (err) {
    toastStore.showToast(getErrorMessage(err), 'error')
  }
}

async function loadLinked(productId) {
  if (!productId) {
    linked.value = []
    return
  }

  try {
    const res = await api.get(`/products/${productId}/materials`)
    linked.value = res.data
  } catch (err) {
    toastStore.showToast(getErrorMessage(err), 'error')
  }
}

async function associate() {
  if (loading.value) return

  try {
    loading.value = true

    await api.post(`/products/${form.value.productId}/materials`, {
      rawMaterialId: Number(form.value.rawMaterialId),
      quantity: Number(form.value.quantity)
    })

    toastStore.showToast('Material associated!', 'success')

    form.value.rawMaterialId = ''
    form.value.quantity = ''

    loadLinked(form.value.productId)
  } catch (err) {
    toastStore.showToast(getErrorMessage(err), 'error')
  } finally {
    loading.value = false
  }
}

async function remove() {
  try {
    await api.delete(`/products/${form.value.productId}/materials/${confirmId.value}`)

    toastStore.showToast('Material removed!', 'success')

    loadLinked(form.value.productId)
  } catch (err) {
    toastStore.showToast(getErrorMessage(err), 'error')
  } finally {
    confirmId.value = null
  }
}

watch(() => form.value.productId, (newVal) => {
  loadLinked(newVal)
})

onMounted(() => {
  loadData()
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

.card:hover {
  transform: translateY(-4px);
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

.linked-section {
  margin-top: 30px;
}

.section-title {
  margin-bottom: 20px;
}

.empty-state {
  text-align: center;
  opacity: 0.6;
  padding: 40px;
}

.linked-item {
  display: flex;
  justify-content: space-between;
  padding: 14px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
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
