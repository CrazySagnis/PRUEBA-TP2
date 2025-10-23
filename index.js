import express from "express"
import routerProducts from "../Practica/src/routers/routerProducts.js"
const app = express()
const PORT = 8080


app.use(express.urlencoded({extended: true}))
app.use(express.json())



app.use("/api/", routerProducts)

app.listen(PORT, () => console.log("Server running..."))