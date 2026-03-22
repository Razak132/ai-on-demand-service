import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import MapPicker from "../components/MapPicker";
import toast from "react-hot-toast";

export default function RequestService(){

const location = useLocation();
const navigate = useNavigate();

const category = location.state?.category;

const [item,setItem] = useState("");
const [problem,setProblem] = useState("");
const [otherProblem,setOtherProblem] = useState("");
const [description,setDescription] = useState("");
const [mapLocation,setMapLocation] = useState(null);
const [predictedCost,setPredictedCost] = useState(null);


/* ---------- CATEGORY DATA ---------- */

const categoryData = {

vehicle:{
items:["Bike","Car","Scooter"],
problems:["Engine Issue","Battery Problem","Tyre Puncture","Brake Issue","Other"]
},

home:{
items:["AC","Refrigerator","Washing Machine","Water Heater"],
problems:["Not Cooling","Gas Leak","Not Starting","Water Leak","Other"]
},

device:{
items:["Mobile","Laptop","Smart TV","Tablet"],
problems:["Screen Broken","Battery Problem","Software Issue","Charging Issue","Other"]
}

};

const items = categoryData[category]?.items || [];
const problems = categoryData[category]?.problems || [];

const serviceName =
problem==="Other" ? otherProblem : problem;


/* ---------- AUTO COST PREDICTION ---------- */

useEffect(()=>{

if(serviceName){
predictCost();
}

},[serviceName]);


/* ---------- COST PREDICTION ---------- */

const predictCost = async ()=>{

try{

const res = await fetch(
"http://localhost:5000/api/predict-cost/"+serviceName
);

const data = await res.json();

if(data.predictedCost){
setPredictedCost(data.predictedCost);
}else{
setPredictedCost(null);
}

}catch{

console.log("Prediction error");

}

};


/* ---------- SUBMIT REQUEST ---------- */

const submitRequest = async ()=>{

if(!item || !problem || !mapLocation){

toast.error("Please fill all fields");
return;

}

const user = JSON.parse(localStorage.getItem("user"));

try{

await fetch(
"http://localhost:5000/api/requests/create",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({

service:serviceName,
item,
description,
location:mapLocation,
user:user.name

})
}
);

toast.success("Service Request Created");

navigate("/services",{
state:{ location: mapLocation }
});

}catch{

toast.error("Request failed");

}

};


return(

<div className="min-h-screen bg-gray-100 flex justify-center p-10">

<div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-4xl">

<h1 className="text-3xl font-bold mb-6">
Request Service
</h1>

<p className="text-gray-500 mb-4">
Category: <span className="capitalize font-semibold">{category}</span>
</p>


{/* ---------- ITEM SELECT ---------- */}

<select
className="border p-3 rounded w-full mb-4"
onChange={(e)=>setItem(e.target.value)}
>

<option value="">Select {category}</option>

{items.map(i=>(
<option key={i}>{i}</option>
))}

</select>


{/* ---------- PROBLEM SELECT ---------- */}

<select
className="border p-3 rounded w-full mb-4"
onChange={(e)=>setProblem(e.target.value)}
>

<option value="">Select Problem</option>

{problems.map(p=>(
<option key={p}>{p}</option>
))}

</select>


{/* ---------- OTHER PROBLEM ---------- */}

{problem==="Other" && (

<input
type="text"
placeholder="Describe problem"
className="border p-3 rounded w-full mb-4"
onChange={(e)=>setOtherProblem(e.target.value)}
/>

)}


{/* ---------- DESCRIPTION ---------- */}

<textarea
placeholder="Additional description"
rows="4"
className="border p-3 rounded w-full mb-6"
onChange={(e)=>setDescription(e.target.value)}
/>


{/* ---------- MAP ---------- */}

<h3 className="font-semibold mb-2">
Select Your Location
</h3>

<div className="rounded-lg overflow-hidden border mb-6">

<MapPicker setLocation={setMapLocation} />

</div>


{/* ---------- COST DISPLAY ---------- */}

{predictedCost && (

<div className="bg-green-100 text-green-700 px-4 py-2 rounded mb-4">

Estimated Repair Cost: ₹{predictedCost}

</div>

)}


{/* ---------- SUBMIT ---------- */}

<button
onClick={submitRequest}
className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 w-full"
>

Submit Request

</button>

</div>

</div>

);

}