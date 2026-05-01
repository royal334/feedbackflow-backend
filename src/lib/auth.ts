import { betterAuth } from 'better-auth'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import { prisma } from './prisma'

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  database: prismaAdapter(prisma, {provider: 'postgresql'}),
  emailAndPassword: {enabled: true},
  trustedOrigins: [
     'http://localhost:3000', process.env.FRONTEND_URL as string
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
   },
  advanced: {
  cookiePrefix: 'feedbackflow',
  defaultCookieAttributes: {
    sameSite: 'none',
    secure: true,
    partitioned: true
  }
}
})