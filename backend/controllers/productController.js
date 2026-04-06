import { listProducts } from '../services/productService.js'

export const getProducts = async (req, res, next) => {
  try {
    const products = await listProducts()
    res.json(products)
  } catch (error) {
    next(error)
  }
}
