<template>
  <div class="container">
    <h1 class="title">Production Suggestion</h1>

    <div v-if="!data" class="skeleton-container">
      <div class="skeleton" style="height: 40px;"></div>
      <div style="height: 20px;"></div>
      <div class="skeleton" style="height: 80px;"></div>
      <div style="height: 10px;"></div>
      <div class="skeleton" style="height: 80px;"></div>
    </div>

    <div v-else>
      <div class="total-value">
        <b>Total Value:</b> $ {{ data.grandTotal }}
      </div>

      <div v-if="data.items.length === 0" class="card">
        No production possible with current stock.
      </div>

      <div
        v-for="(item, index) in data.items"
        :key="index"
        class="card item-card"
      >
        <b>{{ item.productName }}</b>
        <p>Quantity Possible: {{ item.quantityPossible }}</p>
        <p>Total Value: $ {{ item.totalValue }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { api } from '../api/api'

const data = ref(null)

async function load() {
  const res = await api.get('/production-suggestion')
  data.value = res.data
}

onMounted(() => {
  load()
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

.total-value {
  margin-bottom: 20px;
  font-size: 20px;
}

.card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  padding: 20px;
  width: 100%;
}

.item-card {
  margin-bottom: 12px;
}

.item-card p {
  margin-top: 8px;
}

.skeleton-container {
  width: 100%;
}

.skeleton {
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.05) 25%,
    rgba(255, 255, 255, 0.1) 50%,
    rgba(255, 255, 255, 0.05) 75%
  );
  background-size: 200% 100%;
  animation: shine 1.5s infinite;
  border-radius: 10px;
}

@keyframes shine {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
