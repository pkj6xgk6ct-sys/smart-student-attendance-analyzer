import { useState } from "react";
import { todayISO, startOfWeek } from "../lib/date";

function formatMinutes(minutes) {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export default function StudyGoalTracker({ sessions }) {
  // State hooks
  const [period, setPeriod] = useState("day");
  const [targetHours, setTargetHours] = useState(2);

  // Filter to completed sessions within the selected period
  const today = todayISO();
  const weekStart = startOfWeek();
  const periodSessions = sessions.filter((s) => {
    if (!s.completed) return false;
    if (period === "day") return s.date === today;
    return new Date(s.date + "T00:00:00") >= weekStart;
  });

  // Calculate progress metrics
  const actualMinutes = periodSessions.reduce((sum, s) => sum + s.duration, 0);
  const targetMinutes = Math.round(targetHours * 60);
  const progressPct =
    targetMinutes > 0
      ? Math.min(100, Math.round((actualMinutes / targetMinutes) * 100))
      : 0;
  const isAchieved = targetMinutes > 0 && actualMinutes >= targetMinutes;

  let barClass;
  if (isAchieved) {
    barClass = "bg-green-500";
  } else if (progressPct >= 70) {
    barClass = "bg-yellow-500";
  } else {
    barClass = "bg-blue-500";
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3">
      {/* Goal Header and Period Toggle */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h3 className="text-sm font-semibold text-gray-700">Study Goal</h3>
        <div className="flex gap-1">
          {[
            { key: "day", label: "Today" },
            { key: "week", label: "This Week" },
          ].map((p) => (
            <button
              key={p.key}
              onClick={() => setPeriod(p.key)}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                period === p.key
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Target Input */}
      <div className="flex items-center gap-2">
        <label className="text-xs text-gray-500 shrink-0">Target:</label>
        <input
          type="number"
          min="0.25"
          step="0.25"
          value={targetHours}
          onChange={(e) => setTargetHours(Number(e.target.value))}
          className="w-20 border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <span className="text-xs text-gray-500">hours</span>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${barClass}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-sm font-bold text-gray-800 w-10 text-right">
            {progressPct}%
          </span>
        </div>
        <p className="text-xs text-gray-400">
          {formatMinutes(actualMinutes)} completed of{" "}
          {formatMinutes(targetMinutes)} goal
          {isAchieved && " — goal reached"}
        </p>
      </div>
    </div>
  );
}
