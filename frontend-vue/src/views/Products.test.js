import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import Products from './Products.vue'
import { productService } from '../services/productService'

// Mock do serviço
vi.mock('../services/productService', () => ({
  productService: {
    getAll: vi.fn(),
    create: vi.fn(),
    delete: vi.fn()
  }
}))

// Mock do toast store
vi.mock('../stores/toastStore', () => ({
  useToastStore: () => ({
    showToast: vi.fn()
  })
}))

describe('Products.vue', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('deve renderizar o título corretamente', () => {
    productService.getAll.mockResolvedValue([])
    
    const wrapper = mount(Products)
    
    expect(wrapper.find('h1').text()).toBe('Products')
  })

  it('deve renderizar o formulário com os campos corretos', () => {
    productService.getAll.mockResolvedValue([])
    
    const wrapper = mount(Products)
    
    const inputs = wrapper.findAll('input')
    expect(inputs).toHaveLength(3)
    expect(inputs[0].attributes('placeholder')).toBe('Code')
    expect(inputs[1].attributes('placeholder')).toBe('Name')
    expect(inputs[2].attributes('placeholder')).toBe('Price')
  })

  it('deve carregar produtos ao montar o componente', async () => {
    const mockProducts = [
      { id: 1, code: 'P001', name: 'Product 1', price: 100 },
      { id: 2, code: 'P002', name: 'Product 2', price: 200 }
    ]
    
    productService.getAll.mockResolvedValue(mockProducts)
    
    const wrapper = mount(Products)
    
    // Aguardar o carregamento
    await wrapper.vm.$nextTick()
    await new Promise(resolve => setTimeout(resolve, 0))
    
    expect(productService.getAll).toHaveBeenCalled()
  })

  it('deve exibir spinner durante o carregamento', async () => {
    productService.getAll.mockImplementation(() => 
      new Promise(resolve => setTimeout(() => resolve([]), 100))
    )
    
    const wrapper = mount(Products)
    
    // Deve mostrar spinner inicialmente
    expect(wrapper.vm.loading).toBe(true)
  })

  it('deve validar campos obrigatórios no formulário', () => {
    productService.getAll.mockResolvedValue([])
    
    const wrapper = mount(Products)
    
    const inputs = wrapper.findAll('input')
    inputs.forEach(input => {
      expect(input.attributes('required')).toBeDefined()
    })
  })
})
