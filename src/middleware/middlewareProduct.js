const validatePost = async (req, res, next) => {
if (!req.body.name) return res.send("NAME es obligatorio.")
    next()
}


export default{
    validatePost
    
}