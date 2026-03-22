import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

/* LOADER */
function Loader() {
  return (
    <div className="flex justify-center items-center py-20">
      <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}

/* SKELETON */
function SkeletonCard(){
  return (
    <div className="bg-white p-6 rounded-xl shadow animate-pulse">
      <div className="h-4 bg-gray-300 w-1/3 mb-4"></div>
      <div className="h-3 bg-gray-200 w-2/3 mb-2"></div>
      <div className="h-3 bg-gray-200 w-1/2"></div>
    </div>
  );
}

export default function Services(){

const navigate = useNavigate();

const [requests,setRequests] = useState([]);
const [loading,setLoading] = useState(true);

const storedUser = localStorage.getItem("user");
const user = storedUser ? JSON.parse(storedUser) : null;

/* LOAD USER REQUESTS */
useEffect(()=>{
if(user){
fetchRequests();
}else{
setLoading(false);
}
},[]);

const fetchRequests = async ()=>{
try{
const res = await fetch(
"http://localhost:5000/api/requests/user/"+user.name
);
const data = await res.json();
setRequests(data);
}catch(err){
console.log("Request fetch error",err);
}finally{
setLoading(false);
}
};

/* SERVICE CATEGORIES */
const categories = [
{
name:"Vehicle Repair Services",
type:"vehicle",
image:"https://images.unsplash.com/photo-1607860108855-64acf2078ed9"
},
{
name:"Home Appliance Repair",
type:"home",
image:"https://images.unsplash.com/photo-1581578731548-c64695cc6952"
},
{
name:"Smart Device Repair",
type:"device",
image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97"
}
];

const openCategory = (type)=>{
navigate("/request",{state:{category:type}});
};

return(
<div className="min-h-screen bg-gray-100 p-10">

<h1 className="text-4xl font-bold text-center mb-10">
Services
</h1>

{/* USER REQUESTS */}

{loading ? (

<div className="max-w-6xl mx-auto mb-12 grid gap-6">
<SkeletonCard/>
<SkeletonCard/>
<SkeletonCard/>
</div>

) : (

user && requests.length > 0 && (

<div className="max-w-6xl mx-auto mb-12">

<h2 className="text-2xl font-bold mb-6">
Your Service Requests
</h2>

<div className="grid gap-6">

{requests.map((r)=>(

<div
key={r._id}
className={`p-6 rounded-xl shadow ${
r.status==="accepted"
? "bg-green-50 border border-green-400"
: "bg-white"
}`}
>

<h3 className="font-bold text-lg">
🛠️ {r.service}
</h3>

<p className="text-gray-600">
{r.description}
</p>

<div className="mt-3 flex gap-4 items-center">

<span className={`px-3 py-1 rounded text-sm ${
r.status==="pending"
? "bg-yellow-200"
: r.status==="accepted"
? "bg-green-300"
: "bg-gray-200"
}`}>
{r.status}
</span>

{r.status==="accepted" && (
<span className="text-green-700 font-semibold">
🚗 Mechanic on the way
</span>
)}

</div>

</div>

))}

</div>

</div>

)

)}

{/* CATEGORY SECTION */}

<h2 className="text-3xl font-bold text-center mb-10">
Choose Service Category
</h2>

<div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

{categories.map((cat)=>(

<div
key={cat.name}
className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition cursor-pointer"
>

<img
src={cat.image}
alt={cat.name}
className="h-60 w-full object-cover transition-transform duration-300 hover:scale-105"
/>

<div className="p-6">

<h2 className="text-xl font-bold mb-2">
{cat.name}
</h2>

<p className="text-gray-500 text-sm mb-4">
Professional technicians available for quick doorstep repair.
</p>

<button
onClick={()=>openCategory(cat.type)}
className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
>
Explore Services
</button>

</div>

</div>

))}

</div>

</div>
);
}