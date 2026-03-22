const mongoose = require("mongoose");

const ServiceRequestSchema = new mongoose.Schema({

service:String,
vehicle:String,
description:String,
user:String,
mechanic:String,

status:{
type:String,
default:"pending"
},

location:{
lat:Number,
lng:Number
},

createdAt:{
type:Date,
default:Date.now
}

});

module.exports = mongoose.model(
"ServiceRequest",
ServiceRequestSchema
);