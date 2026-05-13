import { Request, Response } from 'express'
import { ProductService } from '../service/product.service'

const productService = new ProductService()

export class ProductController {

  async getAll(req: Request, res: Response) {

    const products = await productService.getAllProducts()

    res.json(products)
  }

  async create(req: Request, res: Response) {

    try {

      const product = await productService.createProduct(req.body)

      res.status(201).json(product)

    } catch (error: any) {

      res.status(400).json({
        message: error.message
      })
    }
  }

  async update(req: Request, res: Response) {

    try {

      const id = Number(req.params.id)

      const product = await productService.updateProduct(id, req.body)

      res.json(product)

    } catch (error: any) {

      res.status(400).json({
        message: error.message
      })
    }
  }

  async delete(req: Request, res: Response) {

    try {

      const id = Number(req.params.id)

      await productService.deleteProduct(id)

      res.json({
        message: 'Producto eliminado correctamente'
      })

    } catch (error: any) {

      res.status(400).json({
        message: error.message
      })
    }
  }
}
