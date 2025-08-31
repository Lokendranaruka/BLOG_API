const express = require("express");
const {createPost,getAllPost,getmyPost,updatePost,deletePost} = require("../controllers/postController");
const authMiddleware = require('../middlewares/authMiddleware');
// const { connect } = require("mongoose");

const router = express.Router();


// dotenv.config();
// connect();


// routes
router.get("/",getAllPost);
router.use(authMiddleware);
router.post("/",createPost);
router.get("/me" ,getmyPost);
router.post("/:id",updatePost);
router.delete("/:id",deletePost);


module.exports = router;

