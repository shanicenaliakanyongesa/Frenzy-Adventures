import mongoose from 'mongoose'

export async function connectToMongo(uri: string) {
  if (!uri.trim()) {
    throw new Error('MONGODB_URI is empty.')
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 })
}
