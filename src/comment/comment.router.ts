import { getComment, deleteComment, createComment } from "./comment.controller";
import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware";
import { writeLimiter } from "../middleware/rateLimit.middleware";

const commentRouter = Router()

commentRouter.get('/feedback/:feedbackId/comments', requireAuth, getComment)
commentRouter.post('/feedback/:feedbackId/comments', requireAuth, writeLimiter, createComment)
commentRouter.delete('/feedback/:feedbackId/comments/:commentId', requireAuth, deleteComment)

export default commentRouter