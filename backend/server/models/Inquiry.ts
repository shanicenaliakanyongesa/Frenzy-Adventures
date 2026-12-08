import mongoose, { type InferSchemaType, type Model } from 'mongoose'

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, trim: true, lowercase: true, maxlength: 254 },
    phone: { type: String, trim: true, maxlength: 32 },
    safariSlug: { type: String, trim: true },
    travelMonth: { type: String, match: /^\d{4}-(0[1-9]|1[0-2])$/ },
    adults: { type: Number, required: true, min: 1, max: 20 },
    children: { type: Number, required: true, min: 0, max: 20 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    consentToContact: { type: Boolean, required: true },
    status: { type: String, enum: ['new', 'contacted', 'closed'], default: 'new', index: true },
  },
  { timestamps: true },
)

export type Inquiry = InferSchemaType<typeof inquirySchema>
export const InquiryModel: Model<Inquiry> =
  (mongoose.models.Inquiry as Model<Inquiry> | undefined) ?? mongoose.model<Inquiry>('Inquiry', inquirySchema)
