import { useState } from "react";
import { startOfWeek, startOfMonth, formatDate } from "../lib/date";

const STATUS_META = {
  present: { label: "Present", class: "bg-green-100 text-green-700" },
  late: { label: "Late", class: "bg-yellow-100 text-yellow-700" },
  absent: { label: "Absent", class: "bg-red-100 text-red-700" },
};

const VIEWS = [
  { key: "all", label: "All" },
  { key: "week", label: "This Week" },
  { key: "month", label: "This Month" },
];

function filterSessions(sessions, view) {
  if (view === "all") return sessions;
  const cutoff = view === "week" ? startOfWeek() : startOfMonth();
  return sessions.filter((s) => new Date(s.date) >= cutoff);
}

export default function AttendanceHistory({ sessions, onDelete }) {
  // State hooks
  const [view, setView] = useState("all");

  // Sort and filter sessions (i.e. attendance)
  const sorted = [...sessions].sort((a, b) => b.date.localeCompare(a.date));
  const filtered = filterSessions(sorted, view);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3">
      <div className="flex items-center justify-between flex-wrap gap-2">
        {/* Session History Header */}
        <h3 className="text-sm font-semibold text-gray-700">Session History</h3>

        {/* View Filter Buttons */}
        <div className="flex gap-1">
          {VIEWS.map((v) => (
            <button
              key={v.key}
              onClick={() => setView(v.key)}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                view === v.key
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sessions Container */}
      {filtered.length === 0 ? (
        <p className="text-sm text-gray-400 py-2">
          No sessions recorded for this period.
        </p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {filtered.map((session) => {
            const meta = STATUS_META[session.status] ?? STATUS_META.absent;
            return (
              <li
                key={session.id}
                className="flex items-center justify-between py-2"
              >
                <div className="flex items-center gap-3">
                  {/* Session Label */}
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${meta.class}`}
                  >
                    {meta.label}
                  </span>

                  {/* Session Date */}
                  <span className="text-sm text-gray-700">
                    {formatDate(session.date)}
                  </span>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => onDelete(session.id)}
                  className="text-xs text-gray-400 hover:text-red-500 transition-colors"
                >
                  Remove
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
