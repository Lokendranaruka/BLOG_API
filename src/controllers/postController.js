const post = require("../models/post");

exports.createPost = async (req,res) => {
    try{
        const post = await post.create({...req.body,author:req.id});
        res.status (201).json({message:error.message});
    }catch (error){
        res.status(500).json({message:error.message});
    }
};

exports.getAllPost = async (req,res) =>{
    try{
        const post = await post.find().populate("author","username ","email");
        res.json(post);
    }catch (error){
        res.status(500).json({message:error.message});
    }
};

exports.getmyPost = async (res,req)=>{
    try{
        const post = await post.find({author:req.user.id});
        res.json(post);
    }catch (error){
        res.status(500).json({message:error.message});
    }
};

exports.updatePost = async (req,res) =>{
    try{
        const post = await post.findOneandUpdate({
    _id:req.params.id, author:req.user.id},
        req.body ,
        {new : true}
    );
    if(!post) return res.status(404).json({message:"Post not found"});
    res.json(post);
}catch  (error){
    res.status(500).json({message:error.message});
};

}; 


exports.deletePost = async(req, res) => {
    try{
        const post = await post.findOneandDelete({_id:req.params.id,author:req.user.id});
        if(!post) return res.status(404).json({message:"psot not found and unauthorized"});
        res.json({message:"post Deleted"});
    }catch (error){
        res.status(500)({message:error.message});
    }
};

