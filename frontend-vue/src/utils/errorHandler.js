export function getErrorMessage(err) {
  if (err?.response?.data) {
    if (typeof err.response.data === 'string') {
      return err.response.data
    }
    
    return err.response.data.message || 'Erro inesperado'
  }
  
  if (err?.request) {
    return 'Servidor não está respondendo'
  }
  
  return err?.message || 'Erro inesperado'
}
