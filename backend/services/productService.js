import { getAllProducts } from '../models/productModel.js'

export const listProducts = async () => {
  return getAllProducts()
}
