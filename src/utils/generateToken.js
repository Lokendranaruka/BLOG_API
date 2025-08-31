const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (User)=>{
    return jwt.sign(
        {id:User.id, role:User.role},
        process.env.JWT_SECERET,
            {expiresIn:"1h"}
    );
};

module.exports = generateToken;