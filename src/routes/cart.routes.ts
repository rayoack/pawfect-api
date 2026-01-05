import { Router } from 'express'
import { getCart, addItem, updateItem, removeItem, clearCart } from '../controllers/cartController'
import { authMiddleware } from '../middlewares/authMiddleware'

const router = Router()

// Todas as rotas de carrinho requerem autenticação
router.use(authMiddleware)

router.get('/', getCart)
router.post('/items', addItem)
router.put('/items/:id', updateItem)
router.delete('/items/:id', removeItem)
router.delete('/clear', clearCart)

export default router
