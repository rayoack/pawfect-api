import express, { Application, Request, Response } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import { errorHandler } from './middlewares/errorHandler'

// Importar rotas
import authRoutes from './routes/auth.routes'
import cartRoutes from './routes/cart.routes'
import favoritesRoutes from './routes/favorites.routes'
import productsRoutes from './routes/products.routes'
import categoriesRoutes from './routes/categories.routes'
import bannersRoutes from './routes/banners.routes'
import showcasesRoutes from './routes/showcases.routes'

// Carregar variáveis de ambiente
dotenv.config()

const app: Application = express()
const PORT = process.env.PORT || 3001

// Middlewares globais
app.use(helmet())
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV
  })
})

// Rota raiz
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'Pawfect Pet Care API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      cart: '/api/cart',
      favorites: '/api/favorites',
      products: '/api/products',
      categories: '/api/categories',
      banners: '/api/banners',
      showcases: '/api/showcases'
    }
  })
})

// Rotas da API
app.use('/api/auth', authRoutes)
app.use('/api/cart', cartRoutes)
app.use('/api/favorites', favoritesRoutes)
app.use('/api/products', productsRoutes)
app.use('/api/categories', categoriesRoutes)
app.use('/api/banners', bannersRoutes)
app.use('/api/showcases', showcasesRoutes)

// Error handler (deve ser o último middleware)
app.use(errorHandler)

// Iniciar servidor apenas se não estiver sendo importado como módulo
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`)
    console.log(`📊 Environment: ${process.env.NODE_ENV}`)
    console.log(`🔗 Frontend URL: ${process.env.FRONTEND_URL}`)
    console.log(`🔗 Strapi URL: ${process.env.STRAPI_URL}`)
    console.log(`\n📋 Available endpoints:`)
    console.log(`   - GET  /health`)
    console.log(`   - POST /api/auth/register`)
    console.log(`   - POST /api/auth/login`)
    console.log(`   - GET  /api/auth/me`)
    console.log(`   - GET  /api/cart`)
    console.log(`   - POST /api/cart/items`)
    console.log(`   - GET  /api/favorites`)
    console.log(`   - GET  /api/products`)
    console.log(`   - GET  /api/categories`)
    console.log(`   - GET  /api/banners`)
    console.log(`   - GET  /api/showcases/:identifier`)
  })
}

export default app
