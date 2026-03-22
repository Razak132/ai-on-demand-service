import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Auth(){

const navigate = useNavigate();

const [mode,setMode] = useState("login");
const [role,setRole] = useState("user");

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
const [specialization,setSpecialization] = useState("");
const [experience,setExperience] = useState("");

const [loading,setLoading] = useState(false);

const handleSubmit = async (e)=>{
e.preventDefault();

if(!email || !password){
toast.error("Please fill all required fields");
return;
}

setLoading(true);

try{

const payload = {
email,
password,
role
};

if(mode==="register"){
payload.name = name;

if(role==="mechanic"){
payload.specialization = specialization;
payload.experience = experience;
}
}

const url =
mode==="login"
? "http://localhost:5000/api/auth/login"
: "http://localhost:5000/api/auth/register";

const res = await fetch(url,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(payload)
});

const result = await res.json();

if(!res.ok){
throw new Error(result.message || "Something went wrong");
}

toast.success(result.message || "Success");


/* SAVE USER DATA AFTER LOGIN */

if(mode==="login"){

localStorage.setItem("user", JSON.stringify(result.user));
localStorage.setItem("role", result?.user?.role);

}


/* REDIRECT BASED ON ROLE */


const userRole = result?.user?.role;

if(userRole === "admin"){
navigate("/admin");
}
else if(userRole === "mechanic"){
navigate("/dashboard");
}
else{
navigate("/services");
}

}catch(err){

toast.error(err.message);

}

setLoading(false);

};

return(

<div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-blue-50 px-6">

<div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md">

<h1 className="text-3xl font-extrabold text-center mb-8">
FixIt<span className="text-orange-500">AI</span>
</h1>


{/* LOGIN REGISTER SWITCH */}

<div className="flex mb-6 bg-slate-100 p-1 rounded-xl">

<button
type="button"
onClick={()=>setMode("login")}
className={`flex-1 py-2 rounded-lg font-semibold ${
mode==="login"
? "bg-white shadow text-blue-600"
: "text-slate-600"
}`}
>
Login
</button>

<button
type="button"
onClick={()=>setMode("register")}
className={`flex-1 py-2 rounded-lg font-semibold ${
mode==="register"
? "bg-white shadow text-blue-600"
: "text-slate-600"
}`}
>
Register
</button>

</div>


{/* ROLE SWITCH */}

{mode==="register" && (

<div className="flex mb-6 bg-slate-100 p-1 rounded-xl">

<button
type="button"
onClick={()=>setRole("user")}
className={`flex-1 py-2 rounded-lg font-semibold ${
role==="user"
? "bg-blue-600 text-white"
: "text-slate-600"
}`}
>
User
</button>

<button
type="button"
onClick={()=>setRole("mechanic")}
className={`flex-1 py-2 rounded-lg font-semibold ${
role==="mechanic"
? "bg-blue-600 text-white"
: "text-slate-600"
}`}
>
Mechanic
</button>

</div>

)}

<form onSubmit={handleSubmit} className="space-y-4">

{mode==="register" && (

<input
value={name}
onChange={(e)=>setName(e.target.value)}
type="text"
placeholder="Full Name"
className="w-full border p-3 rounded-lg"
/>

)}

<input
value={email}
onChange={(e)=>setEmail(e.target.value)}
type="email"
placeholder="Email"
className="w-full border p-3 rounded-lg"
/>

<input
value={password}
onChange={(e)=>setPassword(e.target.value)}
type="password"
placeholder="Password"
className="w-full border p-3 rounded-lg"
/>

{mode==="register" && role==="mechanic" && (

<div className="space-y-4">

<input
value={specialization}
onChange={(e)=>setSpecialization(e.target.value)}
type="text"
placeholder="Specialization (AC, Bike, Mobile)"
className="w-full border p-3 rounded-lg"
/>

<input
value={experience}
onChange={(e)=>setExperience(e.target.value)}
type="text"
placeholder="Years of Experience"
className="w-full border p-3 rounded-lg"
/>

</div>

)}

<button
type="submit"
disabled={loading}
className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
>

{loading ? "Processing..." : mode==="login" ? "Login" : "Register"}

</button>

</form>

<p className="text-center text-sm text-slate-500 mt-6">

{mode==="login"
? "Don't have an account?"
: "Already have an account?"}

<button
type="button"
onClick={()=>setMode(mode==="login" ? "register":"login")}
className="text-blue-600 font-semibold ml-2"
>
{mode==="login" ? "Register" : "Login"}
</button>

</p>

</div>
</div>

);

}