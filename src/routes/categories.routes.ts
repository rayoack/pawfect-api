import { Router, Request, Response, NextFunction } from 'express'
import strapiService from '../services/strapiService'

const router = Router()

router.get('/', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const categories = await strapiService.getCategories()
    res.json(categories)
  } catch (error) {
    next(error)
  }
})

export default router
