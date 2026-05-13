import { CategoryRepository } from '../repository/category.repository'

const categoryRepository = new CategoryRepository()

export class CategoryService {

  async getAllCategories() {
    return categoryRepository.getAll()
  }

  async createCategory(nombre: string) {
    if (!nombre || nombre.trim() === '') {
      throw new Error('Nombre obligatorio')
    }

    return categoryRepository.create(nombre)
  }
}
