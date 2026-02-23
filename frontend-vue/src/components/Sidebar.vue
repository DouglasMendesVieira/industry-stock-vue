<template>
  <div class="sidebar">
    <h2 class="sidebar-title">Industry Stock</h2>
    
    <router-link to="/products" class="sidebar-link">
      Products
    </router-link>
    
    <router-link to="/raw-materials" class="sidebar-link">
      Raw Materials
    </router-link>
    
    <router-link to="/associate" class="sidebar-link">
      Associate
    </router-link>
    
    <router-link to="/production" class="sidebar-link">
      Production
    </router-link>
  </div>
</template>

<style scoped>
.sidebar {
  width: 240px;
  background: #020617;
  border-right: 1px solid rgba(255, 255, 255, 0.05);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sidebar-title {
  margin-bottom: 30px;
  font-size: 20px;
}

.sidebar-link {
  padding: 12px 16px;
  border-radius: 10px;
  text-decoration: none;
  color: white;
  font-weight: 500;
  background: transparent;
  transition: 0.2s;
}

.sidebar-link:hover {
  background: rgba(37, 99, 235, 0.2);
}

.sidebar-link.router-link-active {
  background: #2563eb;
}
</style>
