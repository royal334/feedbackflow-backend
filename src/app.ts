import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { toNodeHandler } from "better-auth/node"
import { auth } from './lib/auth'
import feedbackRouter from './feedback/feedback.router'
import { errorHandler } from './middleware/error.middleware'

const app = express()

app.use(helmet())
app.use(cors())

app.all('/api/auth/*splat', toNodeHandler(auth))

app.use(express.json())

app.use('/api', feedbackRouter)

//For railway
app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use(errorHandler)

export default app