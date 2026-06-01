import express from "express"
import {registerUser} from "../controller/user.controller.js"
import {login} from "../controller/user.controller.js"
const userRouter = express.Router()
userRouter.post("/", registerUser)
userRouter.post("/register", registerUser)
userRouter.post("/login", login)
export default userRouter