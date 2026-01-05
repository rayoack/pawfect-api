import { Response } from 'express'
import { PrismaClient } from '@prisma/client'
import { AuthRequest } from '../middlewares/authMiddleware'
import { AppError } from '../middlewares/errorHandler'
import strapiService from '../services/strapiService'

const prisma = new PrismaClient()

export const getFavorites = async (req: AuthRequest, res: Response) => {
  try {
    const favorites = await prisma.favorite.findMany({
      where: { userId: req.user!.userId },
      orderBy: { createdAt: 'desc' }
    })

    // Enriquecer com dados do Strapi
    const favoritesWithDetails = await Promise.all(
      favorites.map(async (fav) => {
        try {
          const product = await strapiService.getProductById(fav.productId)
          return {
            ...fav,
            product
          }
        } catch (error) {
          console.error(`Erro ao buscar produto ${fav.productId}:`, error)
          return {
            ...fav,
            product: null
          }
        }
      })
    )

    // Filtrar favoritos com produtos válidos
    const validFavorites = favoritesWithDetails.filter(fav => fav.product !== null)

    res.json({ favorites: validFavorites })
  } catch (error) {
    throw error
  }
}

export const addFavorite = async (req: AuthRequest, res: Response) => {
  try {
    const { productId } = req.body

    if (!productId) {
      throw new AppError('ProductId é obrigatório', 400)
    }

    // Verificar se produto existe
    try {
      const product = await strapiService.getProductById(productId)
      if (!product) {
        throw new AppError('Produto não encontrado', 404)
      }
    } catch (error) {
      throw new AppError('Produto não encontrado', 404)
    }

    // Verificar se já está nos favoritos
    const existing = await prisma.favorite.findUnique({
      where: {
        userId_productId: {
          userId: req.user!.userId,
          productId
        }
      }
    })

    if (existing) {
      throw new AppError('Produto já está nos favoritos', 409)
    }

    const favorite = await prisma.favorite.create({
      data: {
        userId: req.user!.userId,
        productId
      }
    })

    res.status(201).json({ message: 'Produto adicionado aos favoritos', favorite })
  } catch (error) {
    throw error
  }
}

export const removeFavorite = async (req: AuthRequest, res: Response) => {
  try {
    const { productId } = req.params

    await prisma.favorite.delete({
      where: {
        userId_productId: {
          userId: req.user!.userId,
          productId
        }
      }
    })

    res.json({ message: 'Produto removido dos favoritos' })
  } catch (error) {
    throw error
  }
}
