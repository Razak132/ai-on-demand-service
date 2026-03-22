import { Link, useNavigate } from "react-router-dom";

export default function Navbar(){

const navigate = useNavigate();

const storedUser = localStorage.getItem("user");
const user = storedUser ? JSON.parse(storedUser) : null;

const logout = () => {
localStorage.clear();
navigate("/");
};

return(

<nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b">

<div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-6">

{/* LOGO */}
<h1 className="text-2xl font-extrabold tracking-tight cursor-pointer"
onClick={()=>navigate("/")}>
FixIt<span className="text-blue-600">AI</span>
</h1>

{/* MENU */}
<div className="flex items-center gap-6 font-medium">

<Link to="/" className="hover:text-blue-600 transition">Home</Link>

<Link to="/services" className="hover:text-blue-600 transition">Services</Link>

<Link to="/about" className="hover:text-blue-600 transition">About</Link>

{/* ROLE BASED LINKS */}
{user?.role === "mechanic" && (
<Link to="/dashboard" className="hover:text-blue-600">
Dashboard
</Link>
)}

{/* USER / AUTH */}
{!user ? (
<Link
to="/auth"
className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
>
Login
</Link>
) : (
<div className="flex items-center gap-3">

<span className="bg-gray-100 px-3 py-1 rounded text-sm">
{user.name}
</span>

<button
onClick={logout}
className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
>
Logout
</button>

</div>
)}

</div>

</div>

</nav>

);
}