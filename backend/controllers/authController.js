const User = require("../models/User");


// REGISTER
exports.register = async (req,res) => {

try{

const {name,email,password,role,specialization,experience} = req.body;

// CHECK IF USER EXISTS
const existingUser = await User.findOne({email});

if(existingUser){
return res.status(400).json({
message:"User already exists"
});
}

// CREATE USER
const user = new User({
name,
email,
password,
role,
specialization: role==="mechanic" ? specialization : undefined,
experience: role==="mechanic" ? experience : undefined,
approved: role==="mechanic" ? false : true
});

await user.save();

res.status(201).json({
message:"Registration successful"
});

}catch(err){

console.error("REGISTER ERROR:",err);

res.status(500).json({
message:"Server error during registration"
});

}

};



// LOGIN
exports.login = async (req,res) => {

try{

const {email,password} = req.body;

const user = await User.findOne({email,password});

if(!user){
return res.status(401).json({
message:"Invalid credentials"
});
}

if(user.role === "mechanic" && !user.approved){
return res.json({
message:"Mechanic waiting for admin approval"
});
}

res.json({
message:"Login successful",
user
});

}catch(err){

console.error("LOGIN ERROR:",err);

res.status(500).json({
message:"Server error during login"
});

}

};



// GET PENDING MECHANICS (ADMIN)
exports.getPendingMechanics = async (req,res) => {

try{

const mechanics = await User.find({
role:"mechanic",
approved:false
});

res.json(mechanics);

}catch(err){

res.status(500).json({error:err.message});

}

};



// APPROVE MECHANIC
exports.approveMechanic = async (req,res) => {

try{

const mechanic = await User.findByIdAndUpdate(
req.params.id,
{approved:true},
{new:true}
);

res.json({
message:"Mechanic approved",
mechanic
});

}catch(err){

res.status(500).json({error:err.message});

}

};