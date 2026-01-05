import { Router } from 'express'
import strapiService from '../services/strapiService'

const router = Router()

router.get('/', async (req, res, next) => {
  try {
    const products = await strapiService.getProducts(req.query)
    res.json(products)
  } catch (error) {
    next(error)
  }
})

router.get('/:slug', async (req, res, next) => {
  try {
    const product = await strapiService.getProductBySlug(req.params.slug)
    if (!product) {
      return res.status(404).json({ error: 'Produto não encontrado' })
    }
    res.json(product)
  } catch (error) {
    next(error)
  }
})

export default router
