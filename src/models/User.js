const mongose = require("mongoose");

const UserSchema = new mongose.Schema({
    name : {type:'string',require:true,unique:true},
    email: {type:'string',require:true,unique:true},
    password :{type:'string',require:true},
    role:{type:'string',enum:["user","admin"],default:true}
} ,{timestamps:true});

module.exports = mongose.model("User",UserSchema);
