const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({

service:{
type:String,
required:true
},

user:String,

mechanic:String,

cost:{
type:Number,
required:true
},

rating:{
type:Number,
min:1,
max:5
},

date:{
type:Date,
default:Date.now
}

});

module.exports = mongoose.model("Feedback", feedbackSchema);