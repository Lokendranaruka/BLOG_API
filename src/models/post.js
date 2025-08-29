const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title:{type:"string",required:true},
    content:{type:"string",required:true},
    author:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
    published:{type:"boolean", default:false}
},{timestamps:true});

module.exports = mongoose.model('post',postSchema)