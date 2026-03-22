import { Link } from "react-router-dom";

export default function Footer(){

return(

<footer className="bg-gray-900 text-white mt-20">

<div className="max-w-7xl mx-auto px-8 py-12 grid md:grid-cols-3 gap-10">

{/* LOGO */}

<div>

<h2 className="text-2xl font-bold mb-4">
FixIt<span className="text-blue-400">AI</span>
</h2>

<p className="text-gray-400">
FixItAI is an intelligent service platform that connects users
with nearby technicians for home appliances, vehicles,
and smart devices. Our system uses AI-based cost prediction
and real-time tracking to provide fast and reliable services.
</p>

</div>


{/* QUICK LINKS */}

<div>

<h3 className="font-semibold mb-4 text-lg">
Quick Links
</h3>

<div className="flex flex-col gap-2 text-gray-400">

<Link to="/">Home</Link>
<Link to="/services">Services</Link>
<Link to="/about">About Us</Link>

</div>

</div>


{/* CONTACT */}

<div>

<h3 className="font-semibold mb-4 text-lg">
Contact
</h3>

<p className="text-gray-400">
Email: support@fixitai.com
</p>

<p className="text-gray-400">
Phone: +91 98765 43210
</p>

<p className="text-gray-400">
Location: Vijayawada, India
</p>

</div>

</div>


<div className="border-t border-gray-700 text-center py-4 text-gray-400">

© 2026 FixItAI. All rights reserved.

</div>

</footer>

);

}