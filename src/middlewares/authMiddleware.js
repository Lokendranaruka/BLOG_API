const jwt = require('jsonwebtoken');


const authMiddleware = (req,res) =>{
    const token= req.headers["authorization"]?.split(" ")[1];
    if(!token) return res.status(401).json({message:"NO token provided"});

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECERT);
        req.user = decoded 
        next();
    }catch {
        return res.status(403).json({message:'Invalid token'});
    }
};

module.exports = authMiddleware;