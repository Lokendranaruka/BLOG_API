require("dotenv").config();
const express = require("express");
const connectDB =require("./DataBase/db");
const authRoutes = require ('./Routes/authRoutes');
const postRoutes = require("./Routes/postRoutes");
const cors = require("cors");
// const mongoose = require('mongoose');
// const { default: mongoose } = require("mongoose");


// dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// mongoose.connect(process.env.MONGO_URI,{
//     useNewUrlParser: true,
//     useUnifiedTopology: true,        
// })
// .then(() => console.log("MongoDB connected"))
// .catch((error) => console.error("MongoDB connection error:", error));

app.use("/api/auth",authRoutes);
app.use("/api/post",postRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT,() => console.log(`server running on port,${PORT}`));


