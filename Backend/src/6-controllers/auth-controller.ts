import express, { NextFunction, Request, Response, request } from "express"
import authLogic from "../5-logic/auth-logic"
import CredentialsModel from "../4-models/CredentialsModel"
import { UserModel } from "../4-models/UserModel"
import tokens from "../2-utils/tokens"


const router = express.Router()
 router.post("/auth/register", async(request:Request, response:Response, next: NextFunction)=>{
    try {
        const user = new UserModel(request.body)
        console.log("log from controller:" +JSON.stringify(request.body));
        const token = await authLogic.register(user)
        response.status(201).json(token)
    } catch (error:any) {
        next(error)
    }
 })


 router.post("/auth/login" ,async(request:Request,response:Response,next:NextFunction)=>{
    try {console.log(1111111222222);
        const credentials = new CredentialsModel(request.body)
        const token = await authLogic.login(credentials)
        response.status(200).json(token)
    } catch (error:any) {
        next(error)
    }
})

router.patch("/auth/change-password", async(request: Request, response: Response, next: NextFunction) => {
    try {
        const userId = tokens.getUserIdFromToken(request);
        if (!userId) {
            return response.status(401).json({ message: "Unauthorized" });
        }

        const { currentPassword, newPassword } = request.body;
        await authLogic.changePassword(userId, currentPassword, newPassword);
        response.sendStatus(204);
    } catch (error: any) {
        next(error);
    }
})

router.delete("/auth/logout/", async(request:Request, response:Response, next:NextFunction )=>{
    try {
        
    } catch (error:any) {
        next(error)
    }
})

export default router
