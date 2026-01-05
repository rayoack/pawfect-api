import { Response } from 'express'
import { PrismaClient } from '@prisma/client'
import { AuthRequest } from '../middlewares/authMiddleware'
import { AppError } from '../middlewares/errorHandler'
import strapiService from '../services/strapiService'

const prisma = new PrismaClient()

export const getCart = async (req: AuthRequest, res: Response) => {
  try {
    const cart = await prisma.cart.findUnique({
      where: { userId: req.user!.userId },
      include: { items: true }
    })

    if (!cart) {
      throw new AppError('Carrinho não encontrado', 404)
    }

    // Enriquecer itens com dados do Strapi
    const itemsWithDetails = await Promise.all(
      cart.items.map(async (item) => {
        try {
          const product = await strapiService.getProductById(item.productId)
          return {
            ...item,
            product
          }
        } catch (error) {
          console.error(`Erro ao buscar produto ${item.productId}:`, error)
          return {
            ...item,
            product: null
          }
        }
      })
    )

    // Filtrar itens com produtos válidos
    const validItems = itemsWithDetails.filter(item => item.product !== null)

    res.json({
      cartId: cart.id,
      items: validItems,
      totalItems: validItems.length
    })
  } catch (error) {
    throw error
  }
}

export const addItem = async (req: AuthRequest, res: Response) => {
  try {
    const { productId, quantity, selectedColor, selectedSize } = req.body

    if (!productId || !quantity) {
      throw new AppError('ProductId e quantity são obrigatórios', 400)
    }

    if (quantity < 1) {
      throw new AppError('Quantidade deve ser maior que 0', 400)
    }

    // Verificar se produto existe no Strapi
    try {
      const product = await strapiService.getProductById(productId)
      if (!product) {
        throw new AppError('Produto não encontrado', 404)
      }
    } catch (error) {
      throw new AppError('Produto não encontrado', 404)
    }

    const cart = await prisma.cart.findUnique({
      where: { userId: req.user!.userId }
    })

    if (!cart) {
      throw new AppError('Carrinho não encontrado', 404)
    }

    // Verificar se item já existe
    const existingItem = await prisma.cartItem.findFirst({
      where: {
        cartId: cart.id,
        productId,
        selectedColor: selectedColor || null,
        selectedSize: selectedSize || null
      }
    })

    if (existingItem) {
      // Atualizar quantidade
      const updated = await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + quantity }
      })
      return res.json({ message: 'Quantidade atualizada', item: updated })
    }

    // Criar novo item
    const item = await prisma.cartItem.create({
      data: {
        cartId: cart.id,
        productId,
        quantity,
        selectedColor,
        selectedSize
      }
    })

    res.status(201).json({ message: 'Item adicionado ao carrinho', item })
  } catch (error) {
    throw error
  }
}

export const updateItem = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params
    const { quantity } = req.body

    if (!quantity || quantity < 1) {
      throw new AppError('Quantidade deve ser maior que 0', 400)
    }

    const item = await prisma.cartItem.update({
      where: { id },
      data: { quantity }
    })

    res.json({ message: 'Item atualizado', item })
  } catch (error) {
    throw error
  }
}

export const removeItem = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params

    await prisma.cartItem.delete({
      where: { id }
    })

    res.json({ message: 'Item removido do carrinho' })
  } catch (error) {
    throw error
  }
}

export const clearCart = async (req: AuthRequest, res: Response) => {
  try {
    const cart = await prisma.cart.findUnique({
      where: { userId: req.user!.userId }
    })

    if (!cart) {
      throw new AppError('Carrinho não encontrado', 404)
    }

    await prisma.cartItem.deleteMany({
      where: { cartId: cart.id }
    })

    res.json({ message: 'Carrinho limpo com sucesso' })
  } catch (error) {
    throw error
  }
}
