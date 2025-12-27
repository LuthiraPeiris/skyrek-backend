import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        name : String,
        age : Number,
        email : String
    }
) 

const Product = mongoose.model("Product", productSchema)

export default Product