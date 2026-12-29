import { serve } from '@hono/node-server'
import app from './server'

const port = Number(process.env.PORT || 10000)

serve(
  {
    fetch: app.fetch,
    port,
    hostname: '0.0.0.0'
  },
  (info) => {
    console.log(`SONORA + JioSaavn API listening on http://0.0.0.0:${info.port}`)
  }
)
