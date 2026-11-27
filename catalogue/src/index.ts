import { ConsoleLogger, SilentLogger, TimestampLogger } from './logger.js'
import { ProductNotFoundError } from './product.js'
import { ProductsService } from './products.service.js'

// Changer seulement cette ligne : new SilentLogger() ou new TimestampLogger()
const service = new ProductsService(new ConsoleLogger())

service.create({ id: 1, name: 'Clavier mécanique', price: 89.9, description: 'Switches rouges, rétroéclairé', category: 'peripherique' })
service.create({ id: 2, name: 'Tapis de souris', price: 12.5, category: 'peripherique' })
service.create({ id: 3, name: 'Casque audio', price: 59, description: 'Réduction de bruit', category: 'audio' })

const id = Number(process.argv[2])

try {
  const product = service.findOne(id)
  console.log(product.name)
  console.log(`${product.price} €`)
  console.log(product.description ?? 'Pas de description')
  console.log(`Catégorie : ${product.category}`)
} catch (error) {
  if (error instanceof ProductNotFoundError) console.log(error.message)
  else throw error
}

const names = service.findAll().filter((p) => p.price < 50).map((p) => p.name)
console.log(`Produits à moins de 50 € : ${names.join(', ')}`)
