import { z } from 'zod'

export const createFeedbackSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters')
})

export const updateFeedbackStatusSchema = z.object({
  status: z.enum(['OPEN', 'PLANNED', 'INPROGRESS', 'COMPLETED'])
})