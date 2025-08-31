const jwt = require('jsonwebtoken');


const authMiddleware = (req,res,next) =>{
    try {
        const authHeader= req.headers["authorization"];
        if(!authHeader) return res.status(401).json({message:"NO token provided"});
        
        const token = jwt.verify(token, process.env.JWT_SECERT);
        if(!token) return res.status(401).json({message:"Unauthorized:Token missing"});
        req.user = decoded; 

        next();
    } catch (error) {
        return res.status(401).json({message:'Invalid token'});

    }

};

module.exports = authMiddleware;