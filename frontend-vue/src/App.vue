<template>
  <div class="app-container">
    <Sidebar />
    <main class="main-content">
      <router-view />
    </main>
    <Toast 
      v-if="toastStore.toast" 
      :message="toastStore.toast.message" 
      :type="toastStore.toast.type"
      @close="toastStore.hideToast"
    />
  </div>
</template>

<script setup>
import Sidebar from './components/Sidebar.vue'
import Toast from './components/Toast.vue'
import { useToastStore } from './stores/toastStore'

const toastStore = useToastStore()
</script>

<style scoped>
.app-container {
  display: flex;
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a, #020617);
  color: white;
}

.main-content {
  flex: 1;
  padding: clamp(16px, 4vw, 40px);
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
}
</style>
