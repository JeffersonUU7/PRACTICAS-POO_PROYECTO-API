import { Router } from 'express'
import { CategoryController } from '../controller/category.controller'

const router = Router()
const controller = new CategoryController()

router.get('/', controller.getAll)
router.post('/', controller.create)

export default router