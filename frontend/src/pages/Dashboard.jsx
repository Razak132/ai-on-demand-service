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

/* DISTANCE FUNCTION */
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/* ETA FUNCTION */
function calculateETA(distance) {
  const speed = 40;
  let time = (distance / speed) * 60;
  return time < 1 ? 1 : Math.round(time);
}

export default function Dashboard() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [mechanicLocation, setMechanicLocation] = useState(null);
  const [isOnline, setIsOnline] = useState(false);

  /* LOAD REQUESTS */
  useEffect(() => {
    loadRequests();
    const interval = setInterval(loadRequests, 5000);
    return () => clearInterval(interval);
  }, []);

  /* GET MECHANIC LOCATION */
  useEffect(() => {
    navigator.geolocation.watchPosition(
      (pos) => {
        setMechanicLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      (err) => console.log(err),
      { enableHighAccuracy: true }
    );
  }, []);

  /* SEND LIVE LOCATION TO BACKEND */
  useEffect(() => {
    if (!mechanicLocation) return;

    const interval = setInterval(() => {
      requests.forEach(async (r) => {
        if (r.status === "accepted") {
          try {
            await fetch(
              `http://localhost:5000/api/requests/location/${r._id}`,
              {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(mechanicLocation),
              }
            );
          } catch (err) {
            console.log("Location update error", err);
          }
        }
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [mechanicLocation, requests]);

  const loadRequests = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/requests/all");
      const data = await res.json();
      setRequests(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const acceptRequest = async (id) => {
    setProcessingId(id);

    try {
      await fetch(`http://localhost:5000/api/requests/accept/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mechanic: "Mechanic1" }),
      });

      toast.success("Request Accepted 🚀");
      loadRequests();
    } catch (err) {
      console.log(err);
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold">🚗 Mechanic Dashboard</h1>

        <button
          onClick={() => setIsOnline(!isOnline)}
          className={`px-5 py-2 rounded-full text-white font-semibold shadow ${
            isOnline ? "bg-red-500" : "bg-green-600"
          }`}
        >
          {isOnline ? "Go Offline" : "Go Online"}
        </button>
      </div>

      {loading ? (
        <Loader />
      ) : !isOnline ? (
        <p className="text-center text-gray-500">
          🟢 Go online to receive requests
        </p>
      ) : requests.length === 0 ? (
        <p className="text-center text-gray-500">
          No service requests available
        </p>
      ) : (

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">

          {requests.map((r) => {

            let distance = null;
            let eta = null;

            if (mechanicLocation && r.location) {
              distance = calculateDistance(
                mechanicLocation.lat,
                mechanicLocation.lng,
                r.location.lat,
                r.location.lng
              );

              eta = calculateETA(distance);
            }

            return (
              <div
                key={r._id}
                className="bg-white rounded-2xl shadow-xl overflow-hidden border"
              >

                {/* MAP */}
                <div className="h-52">
                  <RequestMap location={r.location} />
                </div>

                {/* CONTENT */}
                <div className="p-5">

                  <div className="flex justify-between">
                    <h2 className="font-bold">🔧 {r.service}</h2>

                    <span className={`text-xs px-3 py-1 rounded-full ${
                      r.status === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : r.status === "timeout"
                        ? "bg-red-100 text-red-600"
                        : "bg-green-100 text-green-700"
                    }`}>
                      {r.status}
                    </span>
                  </div>

                  <p className="text-sm text-gray-500 mt-1">
                    {r.description}
                  </p>

                  {/* INFO */}
                  <div className="grid grid-cols-3 gap-3 mt-4 text-center text-sm">

                    <div className="bg-gray-100 p-2 rounded">
                      ⏳ {Math.max(
                        0,
                        Math.floor(
                          (new Date(r.expiresAt) - new Date()) / 60000
                        )
                      )} min
                    </div>

                    {distance !== null && (
                      <div className="bg-blue-100 p-2 rounded">
                        📍 {distance < 0.1 ? "Nearby" : `${distance.toFixed(1)} km`}
                      </div>
                    )}

                    {eta !== null && (
                      <div className="bg-green-100 p-2 rounded">
                        ⏱ {eta} min
                      </div>
                    )}

                  </div>

                  {/* STATUS */}
                  {r.status === "accepted" && (
                    <p className="text-green-600 mt-3 font-medium text-center">
                      🚗 On the way
                    </p>
                  )}

                  {/* BUTTON */}
                  {r.status === "pending" && (
                    <button
                      onClick={() => acceptRequest(r._id)}
                      className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg"
                    >
                      {processingId === r._id
                        ? "Accepting..."
                        : "Accept Job"}
                    </button>
                  )}

                </div>
              </div>
            );
          })}

        </div>
      )}
    </div>
  );
}