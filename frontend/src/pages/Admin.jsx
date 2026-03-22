import { useEffect, useState } from "react";
import API from "../services/api";
import Analytics from "../components/Analytics";
function Admin() {

  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {

    const res = await API.get("/requests/all");

    setRequests(res.data);

  };

  const updateStatus = async (id, status) => {

    await API.put(`/requests/accept/${id}`, { mechanic:"Admin" });

    fetchRequests();

  };

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold mb-6">
        Admin Panel
      </h1>
      <Analytics requests={requests} />
      <div className="space-y-4">

        {requests.map((req) => (

          <div
            key={req._id}
            className="bg-white shadow-md rounded p-4 flex justify-between items-center"
          >

            <div>

              <h2 className="font-semibold">
                {req.service}
              </h2>

              <p className="text-gray-500">
                User: {req.user}
              </p>

            </div>

            <div className="space-x-2">

              <span className="font-semibold">
                {req.status}
              </span>

              {req.status === "Pending" && (
                <button
                  onClick={() => updateStatus(req._id, "Accepted")}
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                  Accept
                </button>
              )}

              {req.status === "Accepted" && (
                <button
                  onClick={() => updateStatus(req._id, "Completed")}
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  Complete
                </button>
              )}

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}

export default Admin;