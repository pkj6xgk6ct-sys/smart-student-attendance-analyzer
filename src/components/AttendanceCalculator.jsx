export default function AttendanceCalculator({ sessions, threshold }) {
  // Determine attendance metrics
  const total = sessions.length;
  const attended = sessions.filter(
    (s) => s.status === "present" || s.status === "late",
  ).length;
  const percentage = total > 0 ? Math.round((attended / total) * 100) : null;
  const t = threshold / 100;

  // How many more classes can I miss before falling below threshold?
  // attended / (total + missed) >= t  →  missed <= attended/t - total
  const canMiss =
    total > 0 ? Math.max(0, Math.floor(attended / t - total)) : null;

  // How many consecutive classes must I attend to recover?
  // (attended + need) / (total + need) >= t  →  need >= (t*total - attended) / (1 - t)
  const needToRecover =
    percentage !== null && percentage < threshold && t < 1
      ? Math.ceil((t * total - attended) / (1 - t))
      : null;

  // Display empty div on having no sessions
  if (total === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-2">
          Calculators
        </h3>
        <p className="text-sm text-gray-400">
          Log sessions to see projections.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3">
      {/* Calculator Header */}
      <h3 className="text-sm font-semibold text-gray-700">Calculators</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Number of classes able to miss */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
          <p className="text-xs text-green-600 font-medium mb-1">
            Classes I can still miss
          </p>
          {canMiss !== null && canMiss > 0 ? (
            <p className="text-2xl font-bold text-green-700">{canMiss}</p>
          ) : (
            <p className="text-sm text-green-700 font-semibold">
              None — already at limit
            </p>
          )}
          <p className="text-xs text-gray-400 mt-1">
            before dropping below {threshold}%
          </p>
        </div>

        {/* Number of classes needed to recover */}
        <div
          className={`border rounded-lg p-3 ${needToRecover !== null ? "bg-red-50 border-red-200" : "bg-gray-50 border-gray-200"}`}
        >
          <p
            className={`text-xs font-medium mb-1 ${needToRecover !== null ? "text-red-600" : "text-gray-500"}`}
          >
            Classes needed to recover
          </p>
          {needToRecover !== null ? (
            <p className="text-2xl font-bold text-red-700">{needToRecover}</p>
          ) : (
            <p className="text-sm text-gray-500 font-semibold">
              Not needed — above threshold
            </p>
          )}
          <p className="text-xs text-gray-400 mt-1">
            consecutive classes to reach {threshold}%
          </p>
        </div>
      </div>
    </div>
  );
}
