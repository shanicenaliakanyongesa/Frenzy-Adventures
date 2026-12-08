import { Router, type Request, type Response } from 'express'
import { requireDatabase } from '../http.js'
import { DestinationModel } from '../models/Destination.js'

function asDestinationCard(destination: {
  slug: string
  name: string
  detail: string
  image: string
  imageAlt: string
}) {
  return {
    slug: destination.slug,
    name: destination.name,
    detail: destination.detail,
    image: destination.image,
    imageAlt: destination.imageAlt,
    className: `destination-${destination.slug}`,
  }
}

export const destinationsRouter = Router()

destinationsRouter.get('/', async (_req: Request, res: Response) => {
  if (!requireDatabase(res)) return

  const destinations = await DestinationModel.find({ status: 'published', isFeatured: true })
    .sort({ sortOrder: 1, name: 1 })
    .lean()

  res.json({ data: destinations.map(asDestinationCard) })
})

destinationsRouter.get('/:slug', async (req: Request, res: Response) => {
  if (!requireDatabase(res)) return

  const destination = await DestinationModel.findOne({ slug: req.params.slug, status: 'published' }).lean()
  if (!destination) {
    res.status(404).json({ error: { code: 'DESTINATION_NOT_FOUND', message: 'Destination not found.' } })
    return
  }

  res.json({
    data: {
      ...asDestinationCard(destination),
      summary: destination.summary ?? '',
    },
  })
})
