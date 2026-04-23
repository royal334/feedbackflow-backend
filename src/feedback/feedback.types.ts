export type CreateFeedbackInput = {
     title: string
     description: string
   }
   
   export type UpdateFeedbackStatus = {
     status: 'OPEN' | 'PLANNED' | 'INPROGRESS' | 'COMPLETED'
   }

   export type ApiResponse<T> = {
     success: boolean
     data?: T
     message?: string
   }