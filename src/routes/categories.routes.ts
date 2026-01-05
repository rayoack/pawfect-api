import { Router } from 'express'
import strapiService from '../services/strapiService'

const router = Router()

router.get('/', async (req, res, next) => {
  try {
    const categories = await strapiService.getCategories()
    res.json(categories)
  } catch (error) {
    next(error)
  }
})

export default router
