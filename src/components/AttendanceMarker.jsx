import { useState } from "react";
import { todayISO } from "../lib/date";

const STATUS_OPTIONS = [
  {
    value: "present",
    label: "Present",
    color: "bg-green-100 text-green-700 border-green-300",
  },
  {
    value: "late",
    label: "Late",
    color: "bg-yellow-100 text-yellow-700 border-yellow-300",
  },
  {
    value: "absent",
    label: "Absent",
    color: "bg-red-100 text-red-700 border-red-300",
  },
];

export default function AttendanceMarker({ courseId, onAdd }) {
  // State hooks
  const [date, setDate] = useState(todayISO);
  const [status, setStatus] = useState("present");

  // Event handlers
  function handleSubmit(e) {
    e.preventDefault();
    onAdd({ courseId, date, status });
    setDate(todayISO());
    setStatus("present");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-lg border border-gray-200 p-4"
    >
      {/* Attendance Marker Header */}
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        Log a Session
      </h3>
      <div className="flex flex-wrap items-end gap-3">
        {/* Date */}
        <div>
          <label className="block text-xs text-gray-500 mb-1">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Status Options */}
        <div>
          <label className="block text-xs text-gray-500 mb-1">Status</label>
          <div className="flex gap-2">
            {STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setStatus(opt.value)}
                className={`px-3 py-2 rounded border text-sm font-medium transition-colors ${
                  status === opt.value
                    ? opt.color
                    : "bg-white text-gray-500 border-gray-300 hover:bg-gray-50"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Add Button */}
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition-colors"
        >
          Add
        </button>
      </div>
    </form>
  );
}
