import { createClient } from '@sanity/client'
import { menuCategories } from './data/menuData.js'
import dotenv from 'dotenv'
dotenv.config()

const client = createClient({
  projectId: 'ynjqda0s',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
})

async function seed() {
  await client.delete({query: `*[_type == "menuCategory"]`})
  await client.delete({query: `*[_type == "menuItem"]`})

  for (const category of menuCategories) {
    const itemRefs = []

    for (const item of category.items) {
      const itemDoc = await client.create({
        _type: 'menuItem',
        title: item.name,
        price: item.price,
        description: item.description,
        isPopular: item.popular || false,
      })

      itemRefs.push({
        _type: 'reference',
        _ref: itemDoc._id,
      })

      console.log('Item created:', item.name)
    }

    await client.create({
      _type: 'menuCategory',
      title: category.name,
      description: category.description,
      items: itemRefs,
    })

    console.log('Category created:', category.name)
  }

  console.log('Seeding complete')
}

seed()
