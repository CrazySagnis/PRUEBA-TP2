import servicesProducts from "../services/servicesProducts.js";

const getProducts = async (req, res) => {
    const products = await servicesProducts.getProducts()
    res.send(products)
}

const postProduct = async(req, res) => {
    const product = req.body
    const mensaje = await servicesProducts.postProduct(product)
     res.send(mensaje)
}

const getTypes = async (req, res) => {
    const {type} = req.params
    const prodFiltrados = await servicesProducts.getTypes(type)
    res.send(prodFiltrados)
}

const patchProduct = async (req, res) => {
  
    const { id } = req.params;
    const data = req.body;

    const updatedProduct = await servicesProducts.patchProduct(id, data);

    // Si todo sale bien
    res.send(updatedProduct);
  
};

const deleteProduct = async (req, res) => {
    const {id} = req.params
const deleteProduct = await servicesProducts.deleteProduct(id)
res.send(deleteProduct)
}


export default{
    getProducts,
    postProduct,
    getTypes,
    patchProduct,
    deleteProduct
}