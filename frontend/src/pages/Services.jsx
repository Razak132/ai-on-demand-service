import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TrackingMap from "../components/TrackingMap";

/* LOADER */
function Loader() {
  return (
    <div className="flex justify-center items-center py-20">
      <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}

/* SKELETON */
function SkeletonCard() {
  return (
    <div className="bg-white p-6 rounded-xl shadow animate-pulse">
      <div className="h-4 bg-gray-300 w-1/3 mb-4"></div>
      <div className="h-3 bg-gray-200 w-2/3 mb-2"></div>
      <div className="h-3 bg-gray-200 w-1/2"></div>
    </div>
  );
}

export default function Services() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔥 NEW: moving mechanic
  const [fakeMechanicLocation, setFakeMechanicLocation] = useState(null);

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  /* AUTO REFRESH */
  useEffect(() => {
    if (user) {
      fetchRequests();
      const interval = setInterval(fetchRequests, 5000);
      return () => clearInterval(interval);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/requests/user/" + user.name
      );
      const data = await res.json();
      setRequests(data);
    } catch (err) {
      console.log("Request fetch error", err);
    } finally {
      setLoading(false);
    }
  };

  /* 🔥 MECHANIC MOVEMENT SIMULATION */
  useEffect(() => {
    const active = requests.find((r) => r.status === "accepted");

    if (active && active.location) {
      let lat = active.location.lat + 0.01;
      let lng = active.location.lng + 0.01;

      const interval = setInterval(() => {
        lat -= 0.0005;
        lng -= 0.0005;

        setFakeMechanicLocation({ lat, lng });
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [requests]);

  /* SERVICE CATEGORIES */
  const categories = [
    {
      name: "Vehicle Repair Services",
      type: "vehicle",
      image:
        "https://images.unsplash.com/photo-1607860108855-64acf2078ed9",
    },
    {
      name: "Home Appliance Repair",
      type: "home",
      image:
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952",
    },
    {
      name: "Smart Device Repair",
      type: "device",
      image:
        "https://images.unsplash.com/photo-1598327105666-5b89351aff97",
    },
  ];

  const openCategory = (type) => {
    navigate("/request", { state: { category: type } });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold text-center mb-10">
        Services
      </h1>

      {/* USER REQUESTS */}
      {loading ? (
        <div className="max-w-6xl mx-auto mb-12 grid gap-6">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : (
        user &&
        requests.length > 0 && (
          <div className="max-w-6xl mx-auto mb-12">

            <h2 className="text-2xl font-bold mb-6">
              Your Service Requests
            </h2>

            <div className="grid gap-6">

              {requests.map((r) => {

                let distance = null;
                let eta = null;

                const mechanicLoc =
                  fakeMechanicLocation || r.mechanicLocation;

                if (r.location && mechanicLoc) {
                  const R = 6371;

                  const dLat =
                    (mechanicLoc.lat - r.location.lat) *
                    (Math.PI / 180);

                  const dLon =
                    (mechanicLoc.lng - r.location.lng) *
                    (Math.PI / 180);

                  const a =
                    Math.sin(dLat / 2) ** 2 +
                    Math.cos(r.location.lat * (Math.PI / 180)) *
                      Math.cos(mechanicLoc.lat * (Math.PI / 180)) *
                      Math.sin(dLon / 2) ** 2;

                  const c =
                    2 *
                    Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

                  distance = R * c;

                  const speed = 40;
                  eta = Math.max(
                    1,
                    Math.round((distance / speed) * 60)
                  );
                }

                return (
                  <div
                    key={r._id}
                    className="bg-white rounded-2xl shadow-lg border p-5 flex flex-col gap-4"
                  >

                    {/* HEADER */}
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-lg">
                        🔧 {r.service}
                      </h3>

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          r.status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : r.status === "accepted"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-200"
                        }`}
                      >
                        {r.status.toUpperCase()}
                      </span>
                    </div>

                    <p className="text-gray-600 text-sm">
                      {r.description}
                    </p>

                    {/* MAP */}
                    {r.status === "accepted" && r.location && (
                      <div className="h-44 rounded-lg overflow-hidden border">
                        <TrackingMap
                          userLocation={r.location}
                          mechanicLocation={mechanicLoc}
                        />
                      </div>
                    )}

                    {/* STATUS */}
                    {r.status === "accepted" && (
                      <div className="bg-green-50 p-4 rounded-xl flex justify-between items-center">

                        <div>
                          <p className="text-green-700 font-semibold flex items-center gap-2">
                            <span className="animate-pulse">🚗</span>
                            Mechanic on the way
                          </p>

                          {distance !== null && (
                            <p className="text-sm text-gray-500 mt-1">
                              {distance < 0.1
                                ? "Nearby"
                                : `${distance.toFixed(1)} km away`}
                            </p>
                          )}
                        </div>

                        {eta !== null && (
                          <div className="text-right">
                            <p className="text-xs text-gray-500">
                              ETA
                            </p>
                            <p className="font-bold text-green-700">
                              {eta} min
                            </p>
                          </div>
                        )}

                      </div>
                    )}

                  </div>
                );
              })}
            </div>
          </div>
        )
      )}

      {/* CATEGORY */}
      <h2 className="text-3xl font-bold text-center mb-10">
        Choose Service Category
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {categories.map((cat) => (
          <div
            key={cat.name}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition cursor-pointer"
          >

            <img
              src={cat.image}
              alt={cat.name}
              className="h-60 w-full object-cover hover:scale-105 transition"
            />

            <div className="p-6">

              <h2 className="text-xl font-bold mb-2">
                {cat.name}
              </h2>

              <p className="text-gray-500 text-sm mb-4">
                Professional technicians available for quick repair.
              </p>

              <button
                onClick={() => openCategory(cat.type)}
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