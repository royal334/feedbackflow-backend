import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { toNodeHandler } from "better-auth/node"
import { auth } from './lib/auth'

const app = express()

app.use(helmet())
app.use(cors())

app.all('/api/auth/*splat', toNodeHandler(auth))

app.use(express.json())

//For railway
app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

export default app