import express from "express"
import {feedback} from "../controller/feedback.controller.js"
import {getfeedback} from "../controller/feedback.controller.js"
import {updatefeedback} from "../controller/feedback.controller.js"
import {deletefeedback} from "../controller/feedback.controller.js"
import {getFeedbackById} from "../controller/feedback.controller.js"
import {authenticate} from "../middleware/auth.middleware.js"
const feedbackRouter=express.Router()
feedbackRouter.post("/",feedback)
feedbackRouter.get("/",getfeedback)
feedbackRouter.delete("/:id",deletefeedback)
feedbackRouter.put("/:id",updatefeedback)
feedbackRouter.get("/:id",getFeedbackById)
export default feedbackRouter