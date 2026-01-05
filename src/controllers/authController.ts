import { Request, Response } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { PrismaClient } from '@prisma/client'
import { AppError } from '../middlewares/errorHandler'
import { AuthRequest } from '../middlewares/authMiddleware'

const prisma = new PrismaClient()

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, nome, telefone } = req.body

    // Validações básicas
    if (!email || !password || !nome) {
      throw new AppError('Email, senha e nome são obrigatórios', 400)
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      throw new AppError('Email inválido', 400)
    }

    // Validar senha (mínimo 8 caracteres)
    if (password.length < 8) {
      throw new AppError('Senha deve ter no mínimo 8 caracteres', 400)
    }

    // Verificar se usuário já existe
    const existingUser = await prisma.user.findUnique({ where: { email } })
    if (existingUser) {
      throw new AppError('Email já cadastrado', 409)
    }

    // Hash da senha
    const hashedPassword = await bcrypt.hash(password, 10)

    // Criar usuário
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        nome,
        telefone: telefone || null
      }
    })

    // Criar carrinho vazio
    await prisma.cart.create({
      data: { userId: user.id }
    })

    // Gerar token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: '24h' }
    )

    res.status(201).json({
      message: 'Usuário criado com sucesso',
      token,
      user: {
        id: user.id,
        email: user.email,
        nome: user.nome
      }
    })
  } catch (error) {
    throw error
  }
}

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      throw new AppError('Email e senha são obrigatórios', 400)
    }

    // Buscar usuário
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      throw new AppError('Credenciais inválidas', 401)
    }

    // Verificar senha
    const validPassword = await bcrypt.compare(password, user.password)
    if (!validPassword) {
      throw new AppError('Credenciais inválidas', 401)
    }

    // Gerar token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: '24h' }
    )

    res.json({
      message: 'Login realizado com sucesso',
      token,
      user: {
        id: user.id,
        email: user.email,
        nome: user.nome
      }
    })
  } catch (error) {
    throw error
  }
}

export const getMe = async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      select: {
        id: true,
        email: true,
        nome: true,
        telefone: true,
        createdAt: true
      }
    })

    if (!user) {
      throw new AppError('Usuário não encontrado', 404)
    }

    res.json({ user })
  } catch (error) {
    throw error
  }
}

export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    const { nome, telefone } = req.body

    const user = await prisma.user.update({
      where: { id: req.user!.userId },
      data: {
        ...(nome && { nome }),
        ...(telefone && { telefone })
      },
      select: {
        id: true,
        email: true,
        nome: true,
        telefone: true
      }
    })

    res.json({
      message: 'Perfil atualizado com sucesso',
      user
    })
  } catch (error) {
    throw error
  }
}
