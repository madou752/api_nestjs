import type { Logger } from './logger.js'
import { ProductNotFoundError, type Product } from './product.js'

export class ProductsService {
  private products: Product[] = []

  constructor(private readonly logger: Logger) {}

  create(product: Product): Product {
    this.products.push(product)
    this.logger.log(`${product.name} créé`)
    return product
  }

  findAll(): Product[] {
    return this.products
  }

  findOne(id: number): Product {
    const product = this.products.find((p) => p.id === id)
    if (product === undefined) throw new ProductNotFoundError(id)
    return product
  }
}
