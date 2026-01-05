import { Router } from 'express'
import strapiService from '../services/strapiService'

const router = Router()

router.get('/:identifier', async (req, res, next) => {
  try {
    const showcase = await strapiService.getShowcase(req.params.identifier)
    if (!showcase) {
      return res.status(404).json({ error: 'Vitrine não encontrada' })
    }
    res.json(showcase)
  } catch (error) {
    next(error)
  }
})

export default router
