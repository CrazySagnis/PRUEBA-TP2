import modelsProducts from "./modelsProducts.js";



const Factory = async (type) => {
    switch (type) {
        case "MEM":
            console.log("Persistiendo en la memoria del servidor.")
            return await modelsProducts
        default:
            console.log("Persistiendo en la memoria default.")
            return await modelsProducts
    }
}

export default Factory