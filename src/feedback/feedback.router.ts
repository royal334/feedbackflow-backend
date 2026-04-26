import { Router } from "express";
import { getAllFeedback, updateFeedbackStatus, createFeedback,voteFeedback,deleteFeedback  } from "./feedback.controller";
import { requireAdmin } from "../middleware/admin.middleware";
import { requireAuth } from "../middleware/auth.middleware";
import { writeLimiter } from "../middleware/rateLimit.middleware";

const feedbackRouter = Router()

feedbackRouter.get('/feedback', requireAuth, getAllFeedback)
feedbackRouter.post('/feedback', requireAuth, writeLimiter, createFeedback)
feedbackRouter.patch('/feedback/:id/status', requireAdmin, updateFeedbackStatus)
feedbackRouter.delete('/feedback/:id', requireAdmin, deleteFeedback)
feedbackRouter.post('/feedback/:id/vote', requireAuth, writeLimiter, voteFeedback)

export default feedbackRouter
