import { prisma } from '../prisma/prisma'

export class ProductRepository {

  async getAll() {
    return prisma.product.findMany({
      include: {
        category: true
      }
    })
  }

  async create(data: any) {
    return prisma.product.create({
      data,
      include: {
        category: true
      }
    })
  }

  async findById(id: number) {
    return prisma.product.findUnique({
      where: { id }
    })
  }

  async update(id: number, data: any) {
    return prisma.product.update({
      where: { id },
      data,
      include: {
        category: true
      }
    })
  }

  async delete(id: number) {
    return prisma.product.delete({
      where: { id }
    })
  }
}