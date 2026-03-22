import { useState } from "react";

export default function RequestService(){

const [service,setService] = useState("");
const [description,setDescription] = useState("");
const [predictedCost,setPredictedCost] = useState(null);


/* ---------- PREDICT COST ---------- */

const predictCost = async () => {

if(!service){
alert("Select service first");
return;
}

const res = await fetch(
"http://localhost:5000/api/predict-cost/"+service
);

const data = await res.json();

setPredictedCost(data.predictedCost);

};


/* ---------- SUBMIT REQUEST ---------- */

const submitRequest = async () => {

const res = await fetch(
"http://localhost:5000/api/requests/create",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
service,
description,
user:"Razak"
})
}
);

const data = await res.json();

alert(data.message);

};



return(

<div className="p-10">

<h1 className="text-2xl font-bold mb-6">
Request Service
</h1>


{/* SERVICE SELECT */}

<select
className="border p-3 mb-4 w-full"
onChange={(e)=>setService(e.target.value)}
>

<option value="">Select Service</option>
<option>Bike Repair</option>
<option>AC Repair</option>
<option>Mobile Repair</option>

</select>


{/* DESCRIPTION */}

<textarea
placeholder="Describe problem"
className="border p-3 block mb-4 w-full"
onChange={(e)=>setDescription(e.target.value)}
/>


{/* PREDICT COST BUTTON */}

<button
onClick={predictCost}
className="bg-green-600 text-white px-6 py-3 mr-4 rounded"
>
Predict Cost
</button>


{/* SHOW PREDICTED COST */}

{predictedCost && (

<p className="mt-4 text-lg font-semibold">
Estimated Cost: ₹{predictedCost}
</p>

)}


{/* SUBMIT REQUEST */}

<button
onClick={submitRequest}
className="bg-blue-600 text-white px-6 py-3 mt-6 rounded"
>
Submit Request
</button>

</div>

);

}

const getPrediction = async () => {

const res = await fetch(
"http://localhost:5000/api/predict-cost/"+service
);

const data = await res.json();

setPredictedCost(data.predictedCost);

};