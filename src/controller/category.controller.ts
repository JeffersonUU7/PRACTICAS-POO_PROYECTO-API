import { Request, Response } from 'express'
import { CategoryService } from '../service/category.service'

const categoryService = new CategoryService()

export class CategoryController {

  async getAll(req: Request, res: Response) {

    const categories = await categoryService.getAllCategories()

    res.json(categories)
  }

  async create(req: Request, res: Response) {

    try {

      const { nombre } = req.body

      const category = await categoryService.createCategory(nombre)

      res.status(201).json(category)

    } catch (error: any) {

      res.status(400).json({
        message: error.message
      })
    }
  }
}
