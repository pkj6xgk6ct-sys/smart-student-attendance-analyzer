function calculateAttendanceStats(sessions) {
  const total = sessions.length;

  // Filter sessions based on status flag
  const present = sessions.filter((s) => s.status === "present").length;
  const late = sessions.filter((s) => s.status === "late").length;
  const absent = sessions.filter((s) => s.status === "absent").length;

  // Calculate attended percentage
  const attended = present + late;
  const percentage = total > 0 ? Math.round((attended / total) * 100) : null;

  return { total, present, late, absent, percentage };
}

function calculateBadgeValues(threshold, percentage) {
  let badgeClass, badgeLabel, barClass;

  if (percentage === null) {
    badgeClass = "bg-gray-100 text-gray-500";
    badgeLabel = "No sessions yet";
    barClass = "bg-gray-300";
  } else if (percentage >= threshold) {
    badgeClass = "bg-green-100 text-green-700";
    badgeLabel = "Good standing";
    barClass = "bg-green-500";
  } else if (percentage >= threshold - 10) {
    badgeClass = "bg-yellow-100 text-yellow-700";
    badgeLabel = "At risk";
    barClass = "bg-yellow-500";
  } else {
    badgeClass = "bg-red-100 text-red-700";
    badgeLabel = "Critical";
    barClass = "bg-red-500";
  }

  return { badgeClass, badgeLabel, barClass };
}

export default function AttendanceStats({ sessions, threshold }) {
  // Custom extraction functions
  const { total, present, late, absent, percentage } =
    calculateAttendanceStats(sessions);
  const { badgeClass, badgeLabel, barClass } = calculateBadgeValues(
    threshold,
    percentage,
  );

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
      {/* Attendance Header and Badge */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-700">Attendance</h3>
        <span
          className={`text-xs font-medium px-2 py-1 rounded-full ${badgeClass}`}
        >
          {badgeLabel}
        </span>
      </div>

      <div className="space-y-1">
        <div className="flex items-center gap-2">
          {/* Attendance Progress Bar */}
          <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${barClass}`}
              style={{ width: `${percentage ?? 0}%` }}
            />
          </div>

          {/* Attendance Percentage */}
          <span className="text-sm font-bold text-gray-800 w-12 text-right">
            {percentage !== null ? `${percentage}%` : "—"}
          </span>
        </div>
        <p className="text-xs text-gray-400">Required: {threshold}%</p>
      </div>

      {/* Attendance Metrics */}
      <div className="grid grid-cols-4 gap-2 text-center">
        {/* Total */}
        <div className="bg-gray-50 rounded p-2">
          <p className="text-lg font-bold text-gray-800">{total}</p>
          <p className="text-xs text-gray-400">Total</p>
        </div>

        {/* Present */}
        <div className="bg-green-50 rounded p-2">
          <p className="text-lg font-bold text-green-700">{present}</p>
          <p className="text-xs text-gray-400">Present</p>
        </div>

        {/* Late */}
        <div className="bg-yellow-50 rounded p-2">
          <p className="text-lg font-bold text-yellow-600">{late}</p>
          <p className="text-xs text-gray-400">Late</p>
        </div>

        {/* Absent */}
        <div className="bg-red-50 rounded p-2">
          <p className="text-lg font-bold text-red-600">{absent}</p>
          <p className="text-xs text-gray-400">Absent</p>
        </div>
      </div>
    </div>
  );
}
