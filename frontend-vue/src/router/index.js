import { createRouter, createWebHistory } from 'vue-router'
import Products from '../views/Products.vue'
import RawMaterials from '../views/RawMaterials.vue'
import ProductMaterials from '../views/ProductMaterials.vue'
import ProductionSuggestion from '../views/ProductionSuggestion.vue'

const routes = [
  {
    path: '/',
    redirect: '/products'
  },
  {
    path: '/products',
    name: 'Products',
    component: Products
  },
  {
    path: '/raw-materials',
    name: 'RawMaterials',
    component: RawMaterials
  },
  {
    path: '/associate',
    name: 'ProductMaterials',
    component: ProductMaterials
  },
  {
    path: '/production',
    name: 'ProductionSuggestion',
    component: ProductionSuggestion
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
