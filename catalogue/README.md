# catalogue

Premier programme TypeScript. Zéro `any`.

```bash
npm install
npm start -- 2    # produit 2
npm run errors    # erreurs volontaires
```

## Erreurs (étape 6)

Fichier : `errors/index_error.ts`

| Erreur | Code | Pourquoi |
|---|---|---|
| Faute de frappe `product.nme` | TS2551 | champ existe pas dans `Product` |
| `price: '12.5'` | TS2322 | string au lieu de number |
| `product.price` sans `if` | TS18048 | `findById` peut renvoyer `undefined` |

## Service (exercice 01.3)

Découpé comme NestJS :

- `product.ts` : `Product`, `Category`, `ProductNotFoundError`
- `logger.ts` : interface `Logger` + `ConsoleLogger`, `SilentLogger`, `TimestampLogger`
- `products.service.ts` : produits en privé, logger reçu par le constructeur
- `index.ts` : crée le service, 3 produits

`npm start -- 99` → « Produit 99 introuvable », pas de crash (try/catch).
Changer de logger = changer 1 ligne dans `index.ts`.
