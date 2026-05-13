import express from 'express'
import cors from 'cors'

import categoryRoutes from './routes/category.routes'
import productRoutes from './routes/product.routes'

const app = express()

app.use(cors())
app.use(express.json())

app.use('/category', categoryRoutes)
app.use('/product', productRoutes)

app.listen(8080, () => {
  console.log('Servidor corriendo en puerto 8080')
})