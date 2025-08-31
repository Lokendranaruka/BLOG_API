const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title:{type:"string",required:true},
    description:{type:"string",required:true},
    user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
},{timestamps:true});

module.exports = mongoose.model('Post',postSchema);