import express from "express"
import middlewareProduct from "../middleware/middlewareProduct.js"
import controllerProducts from "../controller/controllerProducts.js"

const router = express.Router()

router.get("/products", controllerProducts.getProducts);
router.post("/products", middlewareProduct.validatePost, controllerProducts.postProduct)
router.get("/products/:type", controllerProducts.getTypes);
router.patch("/products/:id", controllerProducts.patchProduct);
router.delete("/products/:id", controllerProducts.deleteProduct)


export default router