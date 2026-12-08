import mongoose from 'mongoose'
import type { Response } from 'express'

export function requireDatabase(res: Response) {
  if (mongoose.connection.readyState === 1) {
    return true
  }

  res.status(503).json({
    error: {
      code: 'DATABASE_UNAVAILABLE',
      message: 'The service is temporarily unavailable because the database is not connected.',
    },
  })
  return false
}
