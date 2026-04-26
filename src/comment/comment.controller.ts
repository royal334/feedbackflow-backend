import { Response, Request, NextFunction } from "express";
import { commentService } from "./comment.service";
import { createCommentSchema } from "./comment.schema";

export async function getComment(req:Request, res:Response, next:NextFunction){
     try{
          const { feedbackId } = req.params as {feedbackId: string}
          const comments = await commentService.getComment(feedbackId)

          res.status(200).json({success:true, data:comments})

     }
     catch(err){
          next(err)
     }
}

export async function createComment(req:Request, res:Response, next:NextFunction) {
     try{
          const userId = req.user.id
          const validation = createCommentSchema.safeParse(req.body)
          
          if (!validation.success) {
               return res.status(400).json({
                    success: false,
                    message: "Validation failed",
                    errors: validation.error.flatten().fieldErrors
               })
          }

          const { feedbackId } = req.params as {feedbackId: string}
          const { content } = validation.data 

          const comment = await commentService.createComment(content, feedbackId, userId)

          res.status(201).json({success:true,  data:comment})
     }
     catch(err){
          next(err)
     }
}

export async function deleteComment(req:Request, res:Response, next:NextFunction){
     try{
          const { commentId } = req.params as {commentId: string}
          const userId = req.user.id
          const userRole = req.user.role as string

          const data = await commentService.deleteComment(commentId, userId, userRole)

          res.status(200).json({success:true, data})
     }
     catch(err){
          next(err)
     }
}