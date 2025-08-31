const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    name : {type:'string',require:true,unique:true},
    email: {type:'string',require:true,unique:true},
    password :{type:'string',require:true},
    role:{type:'string',enum:["user","admin"],default:true}
} ,{timestamps:true});


// userSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) return next(); // only hash if changed
//   this.password = await bcrypt.hash(this.password, 10);
//   next();
// });

// userSchema.methods.matchPassword = async function (enteredPassword) {
//   return await bcrypt.compare(enteredPassword, this.password);
// };


// const User = mongoose.model("user", userSchema);




// userSchema.methods.matchPassword = async function (enteredPassword) {
//     return await bcrypt.compare(enteredPassword, this.password);
// };

// module.exports = User;
module.exports = mongoose.model("User",UserSchema);
// module.exports = User;
