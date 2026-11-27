import { z } from 'zod/mini'

import packageJson from '../package.json'

const envSchema = z.object({
  VITE_APP_NAME: z._default(z.string(), 'React TW Template'),
  VITE_API_URL: z.nullable(z.optional(z.string())),
})

export const config = {
  BUILD_VERSION: packageJson.version,
  MODE: import.meta.env.MODE,
  ...envSchema.parse(import.meta.env),

  DISCORD_LINK: 'https://discord.com/invite/confidentiallayer',
  X_LINK: 'https://x.com/ConfidentialLyr',
}
