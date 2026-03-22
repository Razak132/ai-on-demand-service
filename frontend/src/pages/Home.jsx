import { Link } from "react-router-dom";

export default function Home() {
  return (
     <div className="bg-slate-50 text-slate-900 min-h-screen">
      {/* HERO */}
<section className="pt-10 pb-32 bg-slate-50">

<div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

{/* LEFT CONTENT */}

<div>

<h1 className="text-5xl font-extrabold leading-tight text-slate-900">

Find Trusted Repair Experts  
<span className="text-blue-600">Near You</span>

</h1>

<p className="mt-6 text-lg text-slate-600 max-w-lg">
Book verified professionals for vehicle repairs,
home appliances, and smart devices.
Fast, reliable service at your doorstep.
</p>


{/* SEARCH BAR */}

<div className="mt-10 flex">

<div className="flex items-center bg-white shadow-xl rounded-2xl overflow-hidden w-full border">

<input
type="text"
placeholder="Search services (AC repair, bike service, phone repair...)"
className="flex-1 px-6 py-5 text-lg outline-none"
/>

<button className="bg-blue-600 text-white px-10 py-5 font-semibold hover:bg-blue-700 transition">
Search
</button>

</div>

</div>


{/* TRUST INFO */}

<div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-600">

<span>✔ Verified Mechanics</span>

<span>✔ Transparent Pricing</span>

<span>✔ Fast Doorstep Service</span>

</div>

</div>


{/* RIGHT SIDE IMAGES */}

<div className="grid grid-cols-2 gap-4">

<img
src="https://images.pexels.com/photos/3807329/pexels-photo-3807329.jpeg"
className="rounded-2xl shadow-md object-cover h-48 w-full"
/>

<img
src="https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg"
className="rounded-2xl shadow-md object-cover h-48 w-full"
/>

<img
src="https://images.pexels.com/photos/4489732/pexels-photo-4489732.jpeg"
className="rounded-2xl shadow-md object-cover h-48 w-full col-span-2"
/>

</div>

</div>

</section>

      {/* SERVICES */}
      <section className="max-w-7xl mx-auto px-6 py-24">

        <h2 className="text-4xl font-extrabold text-center mb-16">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          <div className="bg-white rounded-3xl p-8 border hover:shadow-lg transition">

            <div className="text-5xl mb-4">🚗</div>

            <h3 className="text-xl font-bold mb-2">
              Vehicle Repair
            </h3>

            <p className="text-slate-500">
              Bike and car repair from professional mechanics.
            </p>

          </div>


          <div className="bg-white rounded-3xl p-8 border hover:shadow-lg transition">

            <div className="text-5xl mb-4">❄️</div>

            <h3 className="text-xl font-bold mb-2">
              Home Appliances
            </h3>

            <p className="text-slate-500">
              AC, fridge, and washing machine repair services.
            </p>

          </div>


          <div className="bg-white rounded-3xl p-8 border hover:shadow-lg transition">

            <div className="text-5xl mb-4">📱</div>

            <h3 className="text-xl font-bold mb-2">
              Smart Devices
            </h3>

            <p className="text-slate-500">
              Phone, laptop, and electronics repair.
            </p>

          </div>

        </div>

      </section>


      {/* HOW IT WORKS */}
      <section className="bg-white py-24">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-extrabold mb-16">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-12">

            <div>
              <div className="text-4xl mb-4">📍</div>
              <h3 className="font-bold text-xl">Request Service</h3>
              <p className="text-slate-500 mt-2">
                Select your problem and location.
              </p>
            </div>

            <div>
              <div className="text-4xl mb-4">👨‍🔧</div>
              <h3 className="font-bold text-xl">Mechanic Accepts</h3>
              <p className="text-slate-500 mt-2">
                Nearby professionals receive the request.
              </p>
            </div>

            <div>
              <div className="text-4xl mb-4">✅</div>
              <h3 className="font-bold text-xl">Job Completed</h3>
              <p className="text-slate-500 mt-2">
                Repair completed quickly and safely.
              </p>
            </div>

          </div>

        </div>

      </section>
      <div className="grid md:grid-cols-3 gap-10">


{/* CARD */}

<div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl hover:-translate-y-2 transition">

<div className="flex items-center gap-4">

<img
src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh"
className="w-16 h-16 rounded-full bg-slate-100"
/>

<div>

<h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
Rajesh Kumar
<span className="text-green-600 text-sm">✔</span>
</h3>

<p className="text-sm text-slate-500">
AC Specialist
</p>

</div>

</div>


<div className="mt-4 flex items-center justify-between">

<span className="text-yellow-500 font-semibold">
⭐ 4.9
</span>

<span className="text-sm text-slate-500">
10 yrs experience
</span>

</div>


<div className="mt-6 flex justify-between items-center">

<span className="text-xl font-bold text-slate-900">
₹499
</span>

<button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
Book Now
</button>

</div>

</div>



{/* SECOND CARD */}

<div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl hover:-translate-y-2 transition">

<div className="flex items-center gap-4">

<img
src="https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram"
className="w-16 h-16 rounded-full bg-slate-100"
/>

<div>

<h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
Vikram Singh
<span className="text-green-600 text-sm">✔</span>
</h3>

<p className="text-sm text-slate-500">
Bike Mechanic
</p>

</div>

</div>


<div className="mt-4 flex items-center justify-between">

<span className="text-yellow-500 font-semibold">
⭐ 4.8
</span>

<span className="text-sm text-slate-500">
8 yrs experience
</span>

</div>


<div className="mt-6 flex justify-between items-center">

<span className="text-xl font-bold text-slate-900">
₹299
</span>

<button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
Book Now
</button>

</div>

</div>



{/* THIRD CARD */}

<div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl hover:-translate-y-2 transition">

<div className="flex items-center gap-4">

<img
src="https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun"
className="w-16 h-16 rounded-full bg-slate-100"
/>

<div>

<h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
Arjun Patel
<span className="text-green-600 text-sm">✔</span>
</h3>

<p className="text-sm text-slate-500">
Mobile Repair Expert
</p>

</div>

</div>


<div className="mt-4 flex items-center justify-between">

<span className="text-yellow-500 font-semibold">
⭐ 4.7
</span>

<span className="text-sm text-slate-500">
6 yrs experience
</span>

</div>


<div className="mt-6 flex justify-between items-center">

<span className="text-xl font-bold text-slate-900">
₹199
</span>

<button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
Book Now
</button>

</div>

</div>

</div>
<section className="py-24 bg-slate-50">

<div className="max-w-7xl mx-auto px-6">

<h2 className="text-4xl font-extrabold text-center text-slate-900">
Customer Reviews
</h2>

<p className="text-center text-slate-600 mt-4 mb-16">
See what our customers say about FixItAI
</p>


<div className="grid md:grid-cols-3 gap-10">


{/* REVIEW CARD */}

<div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">

<div className="text-yellow-500 text-lg">
⭐⭐⭐⭐⭐
</div>

<p className="mt-4 text-slate-600">
Great service! The mechanic arrived within 30 minutes and fixed my bike quickly.
</p>

<div className="mt-6 flex items-center gap-3">

<img
src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul"
className="w-10 h-10 rounded-full"
/>

<span className="font-semibold text-slate-800">
Rahul Sharma
</span>

</div>

</div>



{/* REVIEW CARD */}

<div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">

<div className="text-yellow-500 text-lg">
⭐⭐⭐⭐⭐
</div>

<p className="mt-4 text-slate-600">
Very professional AC technician. The repair was quick and affordable.
</p>

<div className="mt-6 flex items-center gap-3">

<img
src="https://api.dicebear.com/7.x/avataaars/svg?seed=Priya"
className="w-10 h-10 rounded-full"
/>

<span className="font-semibold text-slate-800">
Priya Verma
</span>

</div>

</div>



{/* REVIEW CARD */}

<div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">

<div className="text-yellow-500 text-lg">
⭐⭐⭐⭐⭐
</div>

<p className="mt-4 text-slate-600">
Laptop repair service was excellent. Highly recommended platform.
</p>

<div className="mt-6 flex items-center gap-3">

<img
src="https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun"
className="w-10 h-10 rounded-full"
/>

<span className="font-semibold text-slate-800">
Arjun Patel
</span>

</div>

</div>


</div>

</div>

</section>
<section className="py-24 bg-white">

<div className="max-w-7xl mx-auto px-6 text-center">

<h2 className="text-4xl font-extrabold text-slate-900">
How FixIt Works
</h2>

<p className="text-slate-600 mt-4 mb-16">
Book repair services in just three simple steps
</p>


<div className="grid md:grid-cols-3 gap-12">


{/* STEP 1 */}

<div className="p-6">

<div className="text-5xl mb-4">
🔍
</div>

<h3 className="text-xl font-bold text-slate-900">
Search Service
</h3>

<p className="text-slate-600 mt-2">
Search for repair services like AC repair, bike service, or mobile repair.
</p>

</div>


{/* STEP 2 */}

<div className="p-6">

<div className="text-5xl mb-4">
👨‍🔧
</div>

<h3 className="text-xl font-bold text-slate-900">
Mechanic Accepts
</h3>

<p className="text-slate-600 mt-2">
Nearby verified mechanics receive your request and accept the job.
</p>

</div>


{/* STEP 3 */}

<div className="p-6">

<div className="text-5xl mb-4">
✅
</div>

<h3 className="text-xl font-bold text-slate-900">
Repair Completed
</h3>

<p className="text-slate-600 mt-2">
The mechanic arrives at your location and fixes the problem quickly.
</p>

</div>


</div>

</div>

</section>
<section className="py-24 bg-blue-600 text-white">

<div className="max-w-6xl mx-auto px-6 text-center">

<h2 className="text-4xl font-extrabold">
Are You a Skilled Mechanic?
</h2>

<p className="mt-6 text-lg text-blue-100 max-w-2xl mx-auto">
Join FixItAI and start receiving repair requests from customers
near your location. Grow your business and connect with more clients.
</p>

<div className="mt-10">

<button className="bg-white text-blue-600 font-semibold px-8 py-4 rounded-xl hover:bg-slate-100 transition">
Register as Mechanic
</button>

</div>

</div>

</section>
      {/* FOOTER */}
<footer className="text-center p-6 bg-white border-t mt-20">

<p className="text-sm text-gray-500">

© 2026 FixItAI — On Demand Repair Platform

</p>

</footer>

    </div>
  );
}