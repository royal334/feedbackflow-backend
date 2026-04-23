import { Request, Response, NextFunction } from "express";
import { auth } from "../lib/auth";
import { fromNodeHeaders } from "better-auth/node";

export const requireAdmin = async (req:Request, res:Response, next:NextFunction) =>{
     try{     
          const session = await auth.api.getSession({
          headers: fromNodeHeaders(req.headers)
        })
      
        if (!session) {
          res.status(401).json({ message: 'Unauthorized' })
          return
        }
     
     const role = session.user.role

     if (role !== 'ADMIN') {
          res.status(403).json({ message: 'Forbidden' })
          return
     }
    
     req.user = session.user
     next()

     }
     catch(err){
          res.status(500).json({ message: 'Internal server error' })
     }
}