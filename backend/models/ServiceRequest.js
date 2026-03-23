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
},
expiresAt: {
    type:Date,
    default: () => new Date(Date.now() + 1.5 * 60 * 60 * 1000)
},
mechanicLocation:{
    lat:Number,
    lng:Number,
}

});

module.exports = mongoose.model(
"ServiceRequest",
ServiceRequestSchema
);