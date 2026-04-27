// pages/ApplyLeave.jsx
import { useState } from "react";
import API from "../services/api";

export default function ApplyLeave() {
  const [form, setForm] = useState({
    employee: "",
    leave_type: "SICK",
    start_date: "",
    end_date: "",
    reason: ""
  });

const handleSubmit = async (e) => {
  e.preventDefault();
if (!form.employee) {
  alert("Employee ID is required");
  return;
}
  try {
    await API.post("leaves/", {
      employee: form.employee,        // MUST match Django FK field
      start_date: form.start_date,
      end_date: form.end_date,
      reason: form.reason,
      status: "Pending"              // optional if required in backend
    });

    alert("Leave applied!");
  } catch (error) {
    console.log("Error response:", error.response?.data);
    alert("Failed to apply leave");
  }
};

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow rounded-lg">
      <h2 className="text-xl font-semibold mb-4">Apply for Leave</h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="number"
          placeholder="Employee ID"
          className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={e => setForm({...form, employee: e.target.value})}
        />

        <select
          className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
          onChange={e => setForm({...form, leave_type: e.target.value})}
        >
          <option value="SICK">Sick Leave</option>
          <option value="CASUAL">Casual Leave</option>
          <option value="ANNUAL">Annual Leave</option>
        </select>

        <input
          type="date"
          className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
          onChange={e => setForm({...form, start_date: e.target.value})}
        />

        <input
          type="date"
          className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
          onChange={e => setForm({...form, end_date: e.target.value})}
        />

        <textarea
          placeholder="Reason"
          className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
          onChange={e => setForm({...form, reason: e.target.value})}
        />

        <button
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Apply Leave
        </button>
      </form>
    </div>
  );
}