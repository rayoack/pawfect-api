import { Router } from 'express'
import { getFavorites, addFavorite, removeFavorite } from '../controllers/favoritesController'
import { authMiddleware } from '../middlewares/authMiddleware'

const router = Router()

// Todas as rotas de favoritos requerem autenticação
router.use(authMiddleware)

router.get('/', getFavorites)
router.post('/', addFavorite)
router.delete('/:productId', removeFavorite)

export default router
