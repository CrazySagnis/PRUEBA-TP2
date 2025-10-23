import Factory from "../models/dao.factory.js"

const modelsProducts = await Factory("MEM")

const getProducts = async () => {
    const products = modelsProducts.getProducts()
    return await products
}

const postProduct = async (prod) => {
    const newProd = modelsProducts.postProduct(prod)
    return await newProd
}

const getTypes = async (type) => {
    const prodFiltrados = modelsProducts.getTypes(type)
    return await prodFiltrados
}

const patchProduct = async (id, data) => {
    const updatedProduct = modelsProducts.patchProduct(id, data)
  return await updatedProduct
};

const deleteProduct = async (id) => {
    return await modelsProducts.deleteProduct(id)
}

export default {
    getProducts,
    postProduct,
    getTypes,
    patchProduct,
    deleteProduct
}