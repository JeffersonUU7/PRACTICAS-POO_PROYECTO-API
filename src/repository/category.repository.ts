import { prisma } from '../prisma/prisma'

export class CategoryRepository {

  async getAll() {
    return prisma.category.findMany()
  }

  async create(nombre: string) {
    return prisma.category.create({
      data: {
        nombre
      }
    })
  }

  async findById(id: number) {
    return prisma.category.findUnique({
      where: { id }
    })
  }
}