import { prisma } from '../lib/prisma'
import { CreateFeedbackInput, UpdateFeedbackStatus } from './feedback.types'

export const feedbackService = {
  async getAllFeedback(userId:string) {
    return await prisma.feedback.findMany({
      include: {
        _count: {
          select: { votes: true }
        },
        votes:{
          where:{userId},
          select:{id:true}
        },
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      },
      orderBy: [{createdAt: 'desc'} ]
    })
  },

  async createFeedback(input: CreateFeedbackInput, userId: string) {
    return await prisma.feedback.create({
      data: {
        title: input.title,
        description: input.description,
        userId
      }
    })
  },

  async updateFeedbackStatus(id: string , input: UpdateFeedbackStatus) {
    return await prisma.feedback.update({
      where: { id },
      data: { status: input.status }
    })
  },

  async deleteFeedback(id: string) {
    return await prisma.feedback.delete({
      where: { id }
    })
  },

  async voteFeedback(feedbackId: string, userId: string) {
    const existingVote = await prisma.vote.findUnique({
      where: {
        userId_feedbackId: { userId, feedbackId }
      }
    })

    if (existingVote) {
      return await prisma.vote.delete({
        where: {
          userId_feedbackId: { userId, feedbackId }
        }
      })
    }

    return await prisma.vote.create({
      data: { userId, feedbackId }
    })
  }
}