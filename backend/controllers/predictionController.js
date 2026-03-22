exports.predictCost = async (req,res)=>{

try{

const service = req.params.service;

const feedbacks = await Feedback.find({service});

if(feedbacks.length === 0){

return res.json({
predictedCost:null
});

}

let total = 0;

feedbacks.forEach(f=>{
total += f.cost;
});

const predicted = total / feedbacks.length;

res.json({
service,
predictedCost:Math.round(predicted)
});

}catch(err){

res.status(500).json({error:err.message});

}

};