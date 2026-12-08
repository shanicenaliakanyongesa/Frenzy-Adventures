import mongoose from 'mongoose'
import { createApp } from './app.js'
import { connectToMongo } from './db.js'
import { loadEnvironment } from './environment.js'

loadEnvironment()
const port = Number(process.env.PORT ?? 3000)
const app = createApp()
const server = app.listen(port, () => {
  console.log(`Frenzy Adventures API listening on port ${port}.`)
})

const mongoUri = process.env.MONGODB_URI
if (mongoUri) {
  connectToMongo(mongoUri).catch((error: unknown) => {
    console.error('MongoDB connection failed:', error)
  })
} else {
  console.error(
    'MONGODB_URI is not configured. Set it in backend/.env or in the backend host environment; backend/.env.example is only a template.',
  )
}

function shutdown() {
  server.close(() => {
    mongoose.disconnect().catch((error: unknown) => {
      console.error('MongoDB disconnect failed:', error)
      process.exitCode = 1
    })
  })
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
