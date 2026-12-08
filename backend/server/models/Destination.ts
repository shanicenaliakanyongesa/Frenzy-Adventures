import mongoose, { type InferSchemaType, type Model } from 'mongoose'

const destinationSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true, trim: true },
    name: { type: String, required: true, trim: true },
    detail: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    imageAlt: { type: String, required: true, trim: true },
    summary: { type: String, trim: true, maxlength: 500 },
    isFeatured: { type: Boolean, default: false, index: true },
    sortOrder: { type: Number, default: 0, index: true },
    status: { type: String, enum: ['draft', 'published'], default: 'draft', index: true },
  },
  { timestamps: true },
)

export type Destination = InferSchemaType<typeof destinationSchema>
export const DestinationModel: Model<Destination> =
  (mongoose.models.Destination as Model<Destination> | undefined) ??
  mongoose.model<Destination>('Destination', destinationSchema)
