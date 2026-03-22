import { useEffect, useState } from "react";
import RequestMap from "../components/RequestMap";
import toast from "react-hot-toast";

/* LOADER */
function Loader() {
  return (
    <div className="flex justify-center items-center py-20">
      <div className="w-10 h-10 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}

export default function Dashboard(){

const [requests,setRequests] = useState([]);
const [loading,setLoading] = useState(true);
const [processingId,setProcessingId] = useState(null);

/* LOAD REQUESTS */
useEffect(()=>{
loadRequests();
},[]);

const loadRequests = async () => {
try{
const res = await fetch(
"http://localhost:5000/api/requests/all"
);
const data = await res.json();
setRequests(data);
}catch(err){
console.log("Error loading requests",err);
}finally{
setLoading(false);
}
};

/* ACCEPT REQUEST */
const acceptRequest = async(id)=>{
setProcessingId(id);

try{
await fetch(
`http://localhost:5000/api/requests/accept/${id}`,
{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
mechanic:"Mechanic1"
})
}
);

toast.success("Request Accepted");
loadRequests();

}catch(err){
console.log(err);
}finally{
setProcessingId(null);
}
};

return(
<div className="p-10 bg-gray-50 min-h-screen">

<h1 className="text-3xl font-bold mb-8">
Mechanic Dashboard
</h1>

{loading ? (
<Loader/>
) : requests.length === 0 ? (
<p className="text-gray-500">
No service requests available
</p>
) : (

<div className="grid gap-6">

{requests.map((r)=>(

<div
key={r._id}
className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
>

<h2 className="text-xl font-bold">
🛠️ {r.service}
</h2>

<p className="text-gray-600 mt-2">
{r.description}
</p>

<p className="text-sm text-gray-500 mt-1">
Requested by: {r.user}
</p>

<p className="text-sm mt-2 font-medium">
Status:
<span className={`ml-2 ${
r.status==="pending"
? "text-yellow-600"
: "text-green-600"
}`}>
{r.status}
</span>
</p>

<div className="mt-4">
{r.location && <RequestMap location={r.location}/>}
</div>

{/* BUTTON WITH LOADING */}

{r.status === "pending" && (
<button
onClick={()=>acceptRequest(r._id)}
className="bg-green-600 text-white px-5 py-2 rounded mt-4 hover:bg-green-700"
>
{processingId === r._id ? "Accepting..." : "Accept Job"}
</button>
)}

{r.status === "accepted" && (
<p className="text-green-600 font-semibold mt-4">
🚗 Heading to customer
</p>
)}

</div>

))}

</div>

)}

</div>
);
}