import mongoose from 'mongoose'
import { staticDestinations, staticSafaris } from '../shared/safaris.js'
import { connectToMongo } from './db.js'
import { loadEnvironment } from './environment.js'
import { DestinationModel } from './models/Destination.js'
import { SafariModel } from './models/Safari.js'

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

async function seed() {
  loadEnvironment()
  const mongoUri = process.env.MONGODB_URI
  if (!mongoUri) {
    throw new Error('Set MONGODB_URI in your local .env file before running the seed script.')
  }

  await connectToMongo(mongoUri)

  await Promise.all(
    staticSafaris.map((safari, index) => {
      const durationDays = Number(safari.days.match(/\d+/)?.[0])

      return SafariModel.updateOne(
        { slug: safari.slug },
        {
          $set: {
            title: safari.title,
            daysLabel: safari.days,
            ...(Number.isFinite(durationDays) && durationDays > 0 ? { durationDays } : {}),
            destinations: [safari.place],
            category: safari.category,
            startingPoint: safari.startingPoint,
            priceDisplay: safari.price,
            images: [{ url: safari.image, altText: safari.imageAlt, isCover: true, sortOrder: 0 }],
            externalUrl: safari.url,
            isFeatured: safari.featured ?? false,
            sortOrder: index,
            status: 'published',
            ...(safari.summary !== undefined ? { summary: safari.summary } : {}),
            ...(safari.itinerary !== undefined ? { itinerary: safari.itinerary } : {}),
            ...(safari.pricingTiers !== undefined ? { pricingTiers: safari.pricingTiers } : {}),
            ...(safari.pricingOptions !== undefined ? { pricingOptions: safari.pricingOptions } : {}),
          },
          $setOnInsert: { slug: safari.slug },
        },
        { upsert: true, runValidators: true },
      )
    }),
  )

  await Promise.all(
    staticDestinations.map((destination, index) => {
      const slug = slugify(destination.name)

      return DestinationModel.updateOne(
        { slug },
        {
          $set: {
            name: destination.name,
            detail: destination.detail,
            image: destination.image,
            imageAlt: destination.imageAlt,
            isFeatured: true,
            sortOrder: index,
            status: 'published',
          },
          $setOnInsert: { slug },
        },
        { upsert: true, runValidators: true },
      )
    }),
  )

  console.log(`Seeded ${staticSafaris.length} safaris and ${staticDestinations.length} destinations.`)
}

seed()
  .catch((error: unknown) => {
    console.error('Database seed failed:', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await mongoose.disconnect()
  })
