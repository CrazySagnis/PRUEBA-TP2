const products = [
    {id: 1, name: "Auriculares JBL", productType: "Electrónicos", price:
 300},
    {id: 2, name: "Escoba", productType: "Domestico", price:
 100},
     {id: 3, name: "Mouse", productType: "Electronicos", price:
 250},
     {id: 4, name: "Mouse2", productType: "Electronicos", price:
 100}

]

const getProducts = async () => {
    return  products
}

const postProduct = async (prod) => {
     const nuevoId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
const nuevoProducto = {
    id: nuevoId,
    name: prod.name,
    productType: prod.productType,
    price: Number(prod.price)
  };
    products.push(nuevoProducto)
    return  nuevoProducto
}

const getTypes = async (type) => {
    const prodFiltrados = products.filter(p => p.productType == type)
    return  prodFiltrados
}


const patchProduct = async (id, data = {}) => {
  const numericId = Number(id);
  const productIndex = products.findIndex(p => p.id === numericId);

 if(productIndex == -1){
        return "Error. No se encontró el id."
    }

  const product = products[productIndex];

  // Evitar modificar el ID
  const { id: _omit, ...safeData } = data;

  // Crear el nuevo producto actualizado
  const newProduct = { ...product, ...safeData };

  // Reemplazar el viejo en el array
  products[productIndex] = newProduct;

  // Devolver el producto actualizado
  return  newProduct;
};

const deleteProduct = async (id) => {
    const numericId = Number(id);
  const productIndex = products.findIndex(p => p.id === numericId);
if(productIndex == -1){
        return "Error. No se encontró el id."
    }

    products.splice(productIndex, 1)
    return  products
}

export default{
    getProducts,
    postProduct,
    getTypes,
    patchProduct,
    deleteProduct
}