import express from "express"
import mongoose from "mongoose"
import StudentRouter from "./routes/StudentRouter.js"
import userRouter from "./routes/userRouter.js"
import jwt from "jsonwebtoken"

const mongoURI = "mongodb+srv://admin:12345@cluster0.wicvwix.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

mongoose.connect(mongoURI).then(() =>{
    console.log("Connected to MongoDB cluster")
})


let app = express()

app.use(express.json())

app.use((req,res,next)=>{

    const authorizationHeader = req.header("Authorization")

    if(authorizationHeader != null){
        const token = authorizationHeader.replace("Bearer ","")

        console.log(token)

        jwt.verify(token, "secretkey96#2025",
            (error, content)=>{
                if(content == null){
                    console.log("Invalid token")
                    res.json({
                        message : "Invalid token"
                    })
                }else {
                    
                    req.user = content
                    next()
                }
            }
        ) 
    }else {
        next()
    }

})

app.use("/students", StudentRouter)
app.use("/users", userRouter)


app.listen(5000, () => {
    console.log("Server is running on port 5000")
})