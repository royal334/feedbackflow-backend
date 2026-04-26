import { prisma } from "../lib/prisma";

export const commentService ={
     async getComment(feedbackId:string){
     return prisma.comment.findMany({
          orderBy:{createdAt:"desc"},
          where:{
               feedbackId
          },
          include:{
               user: {
               select: { id: true, name: true }}
          }
     })
},

     async  createComment(content:string, feedbackId:string, userId:string){
     return prisma.comment.create({
          data:{
               content,
               feedbackId,
               userId
          },
          include:{
               user:{
                    select: { id:true, name:true }
               }
          }
     })
},

     async deleteComment(commentId: string, userId: string, userRole: string) {
     const comment = await prisma.comment.findUnique({
       where: { id: commentId }
     })
   
     if (!comment) {
       throw new Error('Comment not found')
     }
   
     const isOwner = comment.userId === userId
     const isAdmin = userRole === 'ADMIN'
   
     if (!isOwner && !isAdmin) {
       throw new Error('Forbidden')
     }
   
     return prisma.comment.delete({
       where: { id: commentId }
     })
   }}