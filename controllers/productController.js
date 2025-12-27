import Product from "../models/Product.js"

export function getProducts(req, res) {

    if(req.user == null){
        res.status(401).json({
            message : "Cannot find user please login and try again"
        })
        return
    }
    if(req.user.role != "admin"){
        res.status(403).json({
            message : "Only admins can view products"
        })
        return
    }

    Product.find().then((products) => {
        res.json(products)

    })
    
}

export function createProduct(req, res) {
    // Read the data inside the request
    console.log(req.body)
    const product = new Product(req.body)

    product.save().then(()=> {
        res.json({
            message : "Product created successfully"
        })
    })
}

export function deleteProduct(req, res){
    res.json({
        "message" : "Deleted product: " + req.body.name
    })
}

export function updateProduct(req, res) {
    res.json({
        "message" : "Updated product: " + req.body.name
    })
}