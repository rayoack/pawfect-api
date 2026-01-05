import { Router } from 'express'
import strapiService from '../services/strapiService'

const router = Router()

router.get('/', async (req, res, next) => {
  try {
    const position = req.query.position as string | undefined
    const banners = await strapiService.getBanners(position)
    res.json(banners)
  } catch (error) {
    next(error)
  }
})

export default router
