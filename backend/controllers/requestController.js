const ServiceRequest = require("../models/ServiceRequest");


exports.createRequest = async (req,res)=>{

try{

const {service,description,user,location} = req.body;

const request = new ServiceRequest({

service,
description,
user,
location

});

await request.save();

res.json({

message:"Service request created",
request

});

}catch(err){

res.status(500).json({error:err.message});

}

};



exports.getRequests = async (req,res)=>{

try{

const requests = await ServiceRequest.find();

res.json(requests);

}catch(err){

res.status(500).json({error:err.message});

}

};



exports.acceptRequest = async (req,res)=>{

try{

const request = await ServiceRequest.findByIdAndUpdate(

req.params.id,

{
status:"accepted",
mechanic:req.body.mechanic
},

{new:true}

);

res.json(request);

}catch(err){

res.status(500).json({error:err.message});

}

};

exports.getUserRequests = async (req,res)=>{

try{

const user = req.params.user;

const requests = await ServiceRequest.find({
user
}).sort({createdAt:-1});

res.json(requests);

}catch(err){

res.status(500).json({error:err.message});

}

};