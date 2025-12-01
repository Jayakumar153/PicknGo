import express from "express"
import { createUser } from "../controllers/authControllers.js"


const Route= express.Router()


   Route.post("/reg",createUser)
    



export default Route