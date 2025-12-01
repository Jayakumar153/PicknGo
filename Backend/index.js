import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import authRoute from "./route/authRoutes.js"
import connectDB from "./config/db.js"



dotenv.config()
connectDB()


const app = express()

app.use(cors())

app.use("/api/auth",authRoute)


const PORT = process.env.PORT|| 5000



app.listen(PORT,()=>{
    console.log(`server connected http://localhost:${PORT}`);
    
})