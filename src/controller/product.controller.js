import Products from "../../products.js"

export const getAllProducts = (req, res) => {
    res.status(200).json({
        message: 'Product retrieved successfully',
        data: Products,
    })
}

export const getProductByid = (req, res) => {
    const {id} = req.params
    const product = Products.find((p) => p.id === parseInt(id))

    if(!product) {
        return res.status(404).json({
            message: "Product not found"
        })
    }

    res.status(200).json({
        message: "Product retrieved successfully",
        data: product,
    })
}

export const createProduct = (req, res) => {
    const {name, price, description, category} = req.body 

    if(!name || !price || !description || !category) {
        return res.status(400).json({
            message: "All fields must be provided"
        })
    }

    const newProduct = {
        id: Products.length + 1,
        name,
        price,
        description,
        category,
    }
    Products.push(newProduct)

    res.status(201).json({
        message: "Product created successfully",
        data: newProduct,
    })
}

export const updateProduct = (req, res) => {
        const {id} = req.params
        const {name, price, description, category} = req.body


        const productIndex = Products.findIndex((p) => p.id === parseInt(id))

        if(productIndex === -1) {
            return res.status(404).json({
                message: "Product not found"
            })
        }
        const updatedProduct = {
            id: parseInt(id),
            name: name || Products[productIndex].name,  
            price: price || Products[productIndex].price,
            description: description || Products[productIndex].description,
            category: category || Products[productIndex].category,
        }
        Products[productIndex] = updatedProduct

        res.status(200).json({
            message: "Product updated successfully",
            data: updatedProduct,
        })
}

export const deleteProduct = (req, res) => {
    const {id} = req.params

    const productIndex = Products.findIndex((p) => p.id === parseInt(id))

    if(productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        })
    }

    Products.splice(productIndex, 1)

    res.status(200).json({
        message: "Product deleted successfully",
    })
}