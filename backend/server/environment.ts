import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import dotenv from 'dotenv'

export function loadEnvironment() {
  const moduleDirectory = dirname(fileURLToPath(import.meta.url))
  const envFile = [
    resolve(moduleDirectory, '../.env'),
    resolve(moduleDirectory, '../../.env'),
    resolve(process.cwd(), 'backend/.env'),
    resolve(process.cwd(), '.env'),
  ].find((path) => existsSync(path))

  if (envFile) {
    dotenv.config({ path: envFile })
  }
}
