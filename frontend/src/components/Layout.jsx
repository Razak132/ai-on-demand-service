import Navbar from "./Navbar";

export default function Layout({children}){

return(

<div className="min-h-screen bg-slate-50">

<Navbar/>

<div className="flex">

{/* SIDEBAR */}

<div className="w-64 bg-white border-r min-h-screen p-6">

<h2 className="text-lg font-bold mb-6">
Menu
</h2>

<ul className="space-y-3">

<li>
<a href="/dashboard" className="block hover:text-blue-600">
Dashboard
</a>
</li>

<li>
<a href="/request" className="block hover:text-blue-600">
Request Service
</a>
</li>

<li>
<a href="/services" className="block hover:text-blue-600">
Services
</a>
</li>

</ul>

</div>


{/* MAIN CONTENT */}

<div className="flex-1 p-10">

{children}

</div>

</div>

</div>

);

}