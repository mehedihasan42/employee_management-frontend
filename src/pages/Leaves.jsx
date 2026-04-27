// pages/Leaves.jsx
import { useEffect, useState } from "react";
import API from "../services/api";

export default function Leaves() {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    API.get("leaves/")
      .then(res => setLeaves(res.data));
  }, []);

  const updateStatus = async (id, status) => {
  try {
    await API.patch(`leaves/${id}/`, { status });
    window.location.reload();
  } catch (err) {
    console.log("ERROR RESPONSE:", err.response?.data);
  }
};

  const getStatusColor = (status) => {
    if (status === "APPROVED") return "bg-green-100 text-green-700";
    if (status === "REJECTED") return "bg-red-100 text-red-700";
    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Leave Requests</h1>

      <div className="space-y-4">
        {leaves.map(leave => (
          <div key={leave.id} className="p-4 border rounded shadow-sm bg-white">

            <p><strong>Employee ID:</strong> {leave.employee}</p>
            <p><strong>Type:</strong> {leave.leave_type}</p>

            <span className={`inline-block px-3 py-1 text-sm rounded mt-2 ${getStatusColor(leave.status)}`}>
              {leave.status}
            </span>

            <div className="flex gap-3 mt-4">
              <button
                onClick={() => updateStatus(leave.id, "Approved")}
                className="px-4 py-1 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Approve
              </button>

              <button
                onClick={() => updateStatus(leave.id, "Rejected")}
                className="px-4 py-1 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Reject
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}