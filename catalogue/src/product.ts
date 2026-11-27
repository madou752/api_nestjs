export type Category = 'peripherique' | 'ecran' | 'audio'

export interface Product {
  id: number
  name: string
  price: number
  description?: string
  category: Category
}

export class ProductNotFoundError extends Error {
  constructor(id: number) {
    super(`Produit ${id} introuvable`)
  }
}
