import express from 'express'
import { createProduct, deleteProduct, updateProduct } from '../controllers/productController.js'

const productRouter = express.Router()




productRouter.post("/", createProduct)

productRouter.delete("/", deleteProduct)

productRouter.put("/", updateProduct)

export default productRouter;

