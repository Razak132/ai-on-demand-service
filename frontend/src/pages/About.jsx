export default function About(){

return(

<div className="bg-gray-50 min-h-screen">

{/* HERO */}

<div className="max-w-6xl mx-auto py-16 px-8 text-center">

<h1 className="text-4xl font-bold mb-6">
About FixItAI
</h1>

<p className="text-gray-600 text-lg">

FixItAI is an intelligent service platform designed to
connect users with nearby technicians instantly.
Our mission is to simplify repair and maintenance
services by integrating Artificial Intelligence,
real-time tracking, and smart service management.

</p>

</div>


{/* IMAGE SECTION */}

<div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-8 mb-20">

<img
src="https://images.unsplash.com/photo-1581093458791-9f3c3900df9b"
className="rounded-xl shadow-lg"
/>

<div>

<h2 className="text-2xl font-bold mb-4">
Smart Service Platform
</h2>

<p className="text-gray-600 mb-4">

FixItAI allows users to request repair services for
vehicles, home appliances, and smart devices.
Our AI system predicts the estimated cost of repair
before the service is even requested.

</p>

<p className="text-gray-600">

Technicians receive requests in real time and
can accept jobs instantly through the mechanic
dashboard.

</p>

</div>

</div>


{/* FEATURES */}

<div className="bg-white py-16">

<div className="max-w-6xl mx-auto px-8">

<h2 className="text-3xl font-bold text-center mb-10">
Key Features
</h2>

<div className="grid md:grid-cols-3 gap-8">

<div className="p-6 shadow rounded-lg">

<h3 className="font-semibold text-lg mb-2">
AI Cost Prediction
</h3>

<p className="text-gray-600">
The platform predicts repair costs using
machine learning models to give users
transparent service pricing.
</p>

</div>


<div className="p-6 shadow rounded-lg">

<h3 className="font-semibold text-lg mb-2">
Real-Time Mechanic Tracking
</h3>

<p className="text-gray-600">
Users can track technicians in real time
similar to ride-sharing platforms.
</p>

</div>


<div className="p-6 shadow rounded-lg">

<h3 className="font-semibold text-lg mb-2">
Admin Management System
</h3>

<p className="text-gray-600">
Admins can approve mechanics,
manage requests and monitor
system activity.
</p>

</div>

</div>

</div>

</div>


{/* CONTACT FORM */}

<div className="max-w-4xl mx-auto py-20 px-8">

<h2 className="text-3xl font-bold text-center mb-8">
Contact Us
</h2>

<form className="bg-white shadow-lg rounded-xl p-8 grid gap-6">

<input
type="text"
placeholder="Your Name"
className="border p-3 rounded"
/>

<input
type="email"
placeholder="Your Email"
className="border p-3 rounded"
/>

<textarea
placeholder="Your Message"
rows="4"
className="border p-3 rounded"
/>

<button
className="bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
>

Send Message

</button>

</form>

</div>

</div>

);

}