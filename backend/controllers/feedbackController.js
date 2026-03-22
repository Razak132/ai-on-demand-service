const Feedback = require("../models/Feedback");


// USER SUBMITS FEEDBACK

exports.submitFeedback = async (req,res)=>{

try{

const {service,user,mechanic,cost,rating} = req.body;

const feedback = new Feedback({
service,
user,
mechanic,
cost,
rating
});

await feedback.save();

res.json({
message:"Feedback submitted",
feedback
});

}catch(err){

res.status(500).json({error:err.message});

}

};