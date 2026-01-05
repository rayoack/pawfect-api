import axios, { AxiosInstance } from 'axios'

interface ProductFilters {
  [key: string]: string | number | boolean | undefined
}

class StrapiService {
  private api: AxiosInstance

  constructor() {
    this.api = axios.create({
      baseURL: `${process.env.STRAPI_URL}/api`,
      headers: {
        'Content-Type': 'application/json'
      }
    })
  }

  async getProducts(filters?: ProductFilters) {
    const response = await this.api.get('/products', {
      params: {
        populate: '*',
        ...filters
      }
    })
    return response.data
  }

  async getProductBySlug(slug: string) {
    const response = await this.api.get('/products', {
      params: {
        'filters[slug][$eq]': slug,
        populate: '*'
      }
    })
    return response.data.data[0] || null
  }

  async getProductById(id: string) {
    const response = await this.api.get(`/products/${id}`, {
      params: { populate: '*' }
    })
    return response.data.data
  }

  async getCategories() {
    const response = await this.api.get('/categories', {
      params: {
        populate: '*',
        'filters[ativa][$eq]': true,
        sort: 'ordem:asc'
      }
    })
    return response.data
  }

  async getBanners(position?: string) {
    const response = await this.api.get('/banners', {
      params: {
        populate: '*',
        'filters[ativo][$eq]': true,
        ...(position && { 'filters[posicao][$eq]': position }),
        sort: 'ordem:asc'
      }
    })
    return response.data
  }

  async getShowcase(identifier: string) {
    const response = await this.api.get('/showcases', {
      params: {
        'filters[identificador][$eq]': identifier,
        'filters[ativa][$eq]': true,
        populate: '*'
      }
    })
    return response.data.data[0] || null
  }
}

export default new StrapiService()
