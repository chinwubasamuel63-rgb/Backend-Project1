import { Router } from "express";
import { getAllProducts, getProductByid, createProduct, updateProduct, deleteProduct } from "../controller/product.controller.js";

const router = Router();

router.get('/products', getAllProducts)
router.get('/products/:id', getProductByid)
router.post('/products', createProduct) 
router.put('/products/:id', updateProduct)
router.delete('/products/:id', deleteProduct)

export default router;
