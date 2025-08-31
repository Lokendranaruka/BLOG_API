const mongoose = require('mongoose');
const config = require('dotenv').config();

const connectDB = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URI||"mongodb://127.0.0.1:27017/test");
        console.log("MongoDB Connected");
    
    }catch(error){
        console.error(`DB connection failed, ${error.message}`);
        process.exit(1);
    }
};


module.exports= connectDB;

// const mongoose = require("mongoose");

// const connectDB = async () => {
// try {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log(`MongoDB Connected`);
// } catch (error) {
//     console.error(`Error: ${error.message}`);
//     process.exit(1);
// }
// };

// module.exports = connectDB;