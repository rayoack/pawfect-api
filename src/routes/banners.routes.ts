import { Router, Request, Response, NextFunction } from 'express'
import strapiService from '../services/strapiService'

const router = Router()

router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const position = req.query.position as string | undefined
    const banners = await strapiService.getBanners(position)
    res.json(banners)
  } catch (error) {
    next(error)
  }
})

export default router
