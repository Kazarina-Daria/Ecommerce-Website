import { type SchemaTypeDefinition } from 'sanity'
import { categoryType } from './categoryType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [categoryType, blokContentType,productType, orderType, brandType, blogType, blogCategoryType, authorType, addressType],
}
