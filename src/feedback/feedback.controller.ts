import { NextFunction, Request, Response } from "express";
import { feedbackService } from "./feedback.service";
import { createFeedbackSchema, updateFeedbackStatusSchema } from "./feedback.schema";

export async function getAllFeedback(req:Request, res:Response, next:NextFunction){
     try{
          const userId = req.user.id
          const feedbacks = await feedbackService.getAllFeedback(userId)
          res.status(200).json({success:true, data:feedbacks})
     }
     catch(err){
          next(err)
     }
}

export async function createFeedback(req:Request, res:Response, next:NextFunction) {

     try{     

          const result = createFeedbackSchema.safeParse(req.body)

          if (!result.success) {
               res.status(400).json({
               success: false,
               message: result.error.flatten().fieldErrors 
            })
            return
          }

          const userId = req.user.id

          const feedback = await feedbackService.createFeedback(result.data, userId)

          res.status(201).json({success: true, data:feedback})
     }
     catch(err){
          next(err)

     }
     
}

export async function updateFeedbackStatus(req:Request, res:Response, next:NextFunction){
     try{
          const { id } = req.params as {id: string}
          const { status } = req.body

          const result = updateFeedbackStatusSchema.safeParse(req.body)

          if (!result.success) {
               res.status(400).json({
               success: false,
               message: result.error.message
            })
            return
          }
          
          
          const data = await feedbackService.updateFeedbackStatus(id, {status})

          res.status(200).json({success:true, data})
     }
     catch(err){
          next(err)

     }

}

export async function deleteFeedback(req:Request, res:Response, next:NextFunction) {
     try{
          const { id } = req.params as {id: string}
          const data = await feedbackService.deleteFeedback(id)

          res.status(200).json({success:true, data})

     }
     catch(err){
          next(err)
     }
     
}

export async function voteFeedback(req:Request, res:Response, next:NextFunction) {
     try{
          const { id } = req.params as {id: string}
          const { id:userId } = req.user

          const data = await feedbackService.voteFeedback(id, userId)

          res.status(200).json({success:true, data})

     }
     catch(err){
          next(err)

     }
     
}
