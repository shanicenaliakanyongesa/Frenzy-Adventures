import mongoose, { type InferSchemaType, type Model } from 'mongoose'
import { safariCategories, safariStartingPoints } from '../../shared/safaris.js'

const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    altText: { type: String, required: true, trim: true },
    isCover: { type: Boolean, default: false },
    sortOrder: { type: Number, default: 0 },
  },
  { _id: false },
)

const itineraryDaySchema = new mongoose.Schema(
  {
    day: { type: Number, required: true, min: 1 },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    accommodation: { type: String, trim: true },
  },
  { _id: false },
)

const pricingTierSchema = new mongoose.Schema(
  {
    travelers: { type: Number, required: true, min: 1, max: 50 },
    pricePerPerson: { type: Number, required: true, min: 0 },
    currency: { type: String, required: true, uppercase: true, minlength: 3, maxlength: 3 },
  },
  { _id: false },
)

const pricingOptionSchema = new mongoose.Schema(
  {
    travelers: { type: Number, required: true, min: 1, max: 50 },
    pricePerPerson: { type: Number, required: true, min: 0 },
    currency: { type: String, required: true, uppercase: true, minlength: 3, maxlength: 3 },
    season: { type: String, trim: true, maxlength: 40 },
    vehicle: { type: String, trim: true, maxlength: 60 },
    accommodation: { type: String, trim: true, maxlength: 60 },
  },
  { _id: false },
)

const safariSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true, trim: true },
    title: { type: String, required: true, trim: true },
    summary: { type: String, trim: true, maxlength: 500 },
    daysLabel: { type: String, required: true, trim: true },
    durationDays: { type: Number, min: 1 },
    destinations: { type: [String], required: true, index: true },
    category: { type: String, enum: safariCategories, required: true, index: true },
    startingPoint: { type: String, enum: safariStartingPoints, index: true },
    priceDisplay: { type: String, required: true, trim: true },
    priceAmount: { type: Number, min: 0 },
    currency: { type: String, trim: true, uppercase: true, maxlength: 3 },
    images: { type: [imageSchema], default: [] },
    externalUrl: { type: String, trim: true },
    itinerary: { type: [itineraryDaySchema], default: [] },
    pricingTiers: { type: [pricingTierSchema], default: [] },
    pricingOptions: { type: [pricingOptionSchema], default: [] },
    inclusions: { type: [String], default: [] },
    exclusions: { type: [String], default: [] },
    isFeatured: { type: Boolean, default: false, index: true },
    sortOrder: { type: Number, default: 0, index: true },
    status: { type: String, enum: ['draft', 'published'], default: 'draft', index: true },
  },
  { timestamps: true },
)

export type Safari = InferSchemaType<typeof safariSchema>
export const SafariModel: Model<Safari> =
  (mongoose.models.Safari as Model<Safari> | undefined) ?? mongoose.model<Safari>('Safari', safariSchema)
