import { Router } from "express";
import { getAllFeedback, updateFeedback, createFeedback,voteFeedback,deleteFeedback  } from "./feedback.controller";
import { requireAdmin } from "../middleware/admin.middleware";
import { requireAuth } from "../middleware/auth.middleware";

const feedbackRouter = Router()

feedbackRouter.get('/feedback', requireAuth, getAllFeedback)
feedbackRouter.post('/feedback', requireAuth, createFeedback)
feedbackRouter.patch('/feedback/:id/status', requireAdmin, updateFeedback)
feedbackRouter.delete('/feedback/:id', requireAdmin, deleteFeedback)
feedbackRouter.post('/feedback/:id/vote', requireAuth, voteFeedback)

export default feedbackRouter
