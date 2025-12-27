import express from "express"
import mongoose from "mongoose"
import productRouter from "./routes/productRouter.js"
import userRouter from "./routes/userRouter.js"
import jwt from "jsonwebtoken"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config()

const mongoURI = process.env.MONGO_URL

mongoose.connect(mongoURI).then(() =>{
    console.log("Connected to MongoDB cluster")
})

let app = express()

// Configure CORS properly
app.use(cors({
    origin: 'http://localhost:5173', // Your React/Vite frontend URL
    credentials: true, // Allow cookies if you use them
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}))

app.use(express.json())

// Authentication middleware - SKIP for login/register
app.use((req, res, next) => {
    // Skip authentication for these routes
    const publicRoutes = [
        '/api/users/login',
        '/api/users/register',
        '/users/login',
        '/users/register'
    ]
    
    // Check if current path is a public route
    const isPublicRoute = publicRoutes.some(route => 
        req.path.startsWith(route)
    )
    
    if (isPublicRoute) {
        return next() // Skip auth check for login/register
    }
    
    const authorizationHeader = req.header("Authorization")
    
    if (!authorizationHeader) {
        return res.status(401).json({
            message: "No authorization token provided"
        })
    }
    
    const token = authorizationHeader.replace("Bearer ", "")
    
    jwt.verify(token, process.env.JWT_SECRET, (error, content) => {
        if (error || !content) {
            return res.status(403).json({
                message: "Invalid or expired token"
            })
        }
        
        req.user = content
        next()
    })
})

// Routes
app.use("/api/products", productRouter)
app.use("/api/users", userRouter)
app.use("/users", userRouter) // Legacy support

app.listen(3000, () => {
    console.log("Server is running on port 3000")
})