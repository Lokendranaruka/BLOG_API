const User = require("../models/User");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const generateToken = require("../utils/generateToken");


//register user
exports.register = async(req,res) =>{
    try{
        console.log("income body",req.body);       
         const {username, email,password,role}= req.body;
        
        //if user already exits
        const userexisting =   await User.findOne({email});
        if(userexisting) return res.status(400).json({message:"User Already exists"});

        const hashed = await bcrypt.hash(password, 10);

        const user = await User.create({username, email, password,role});

        res.status(201).json({
            username:user.username,
            email:user.email,
            role:user.role,
            token:generateToken(user)   
        });


    const User = await User.create({
        username,
        email,
        password: hashed,
        role,
    });

    res.status(201).json({
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        token: generateToken(user),
    });
    } catch (error) {
    res.status(500).json({ message: error.message });
    }
};
    
//     res.status(201).json({message:"User registerd",userId:newUser._id});
//     const token =jwt.sign({id:user._id,role:user.role},process.env.JWT_SECERET,{expiresIn:"1h"});
//             res.json({token});
//         }catch (error){
//         res.status(500).json({message:error.message});
//     }   

// };

//login user
exports.login = async (req,res) => {
    try{
        const {email,password} = req.body;
        
        //check user
        const user = await User.findOne({email});

        if(!user) {
            return res.status(400).json({message:"Invalid email or password"});
        }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

        res.json({
            _id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
            token: generateToken(user),
    });
            } catch (error) {
    res.status(500).json({ message: error.message });
        }
};
        