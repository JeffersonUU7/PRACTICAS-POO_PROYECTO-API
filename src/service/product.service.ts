import { ProductRepository } from '../repository/product.repository'
import { CategoryRepository } from '../repository/category.repository'

const productRepository = new ProductRepository()
const categoryRepository = new CategoryRepository()

export class ProductService {

  async getAllProducts() {
    return productRepository.getAll()
  }

  async createProduct(data: any) {
    const { nombre, precio, stock, categoryId } = data

    if (!nombre || nombre.trim() === '') {
      throw new Error('Nombre obligatorio')
    }

    if (precio <= 0) {
      throw new Error('Precio debe ser mayor a 0')
    }

    if (stock < 0) {
      throw new Error('Stock no puede ser negativo')
    }

    const category = await categoryRepository.findById(categoryId)

    if (!category) {
      throw new Error('La categoría no existe')
    }

    return productRepository.create({
      nombre,
      precio,
      stock,
      categoryId
    })
  }

  async updateProduct(id: number, data: any) {
    const product = await productRepository.findById(id)

    if (!product) {
      throw new Error('Producto no encontrado')
    }

    return productRepository.update(id, data)
  }

  async deleteProduct(id: number) {
    const product = await productRepository.findById(id)

    if (!product) {
      throw new Error('Producto no encontrado')
    }

    return productRepository.delete(id)
  }
}
