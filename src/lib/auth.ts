import { betterAuth } from 'better-auth'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import { prisma } from './prisma'

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  database: prismaAdapter(prisma, {provider: 'postgresql'}),
  emailAndPassword: {enabled: true},
  trustedOrigins: [
     'http://localhost:5000',       // Next.js dev
     process.env.FRONTEND_URL ?? '' // Production frontend
   ],
   user: {
     additionalFields: {
       role: {
         type: 'string',
         required: false,
         defaultValue: 'USER',
         input: false // users can't set their own role
       }
     }
   }
})