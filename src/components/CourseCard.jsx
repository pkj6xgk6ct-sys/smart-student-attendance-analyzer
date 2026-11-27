function calculateCourseStats(sessions) {
  const total = sessions.length;
  const attended = sessions.filter(
    (s) => s.status === "present" || s.status === "late",
  ).length;
  const percentage = total > 0 ? Math.round((attended / total) * 100) : null;
  return {
    total,
    percentage,
  };
}

function calculateBadgeValues(course, percentage) {
  let badgeClass = "bg-gray-100 text-gray-500";
  let badgeLabel = "No data";
  let barClass = "bg-gray-300";

  if (percentage !== null) {
    if (percentage >= course.threshold) {
      badgeClass = "bg-green-100 text-green-700";
      badgeLabel = "Good";
      barClass = "bg-green-500";
    } else if (percentage >= course.threshold - 10) {
      badgeClass = "bg-yellow-100 text-yellow-700";
      badgeLabel = "At Risk";
      barClass = "bg-yellow-500";
    } else {
      badgeClass = "bg-red-100 text-red-700";
      badgeLabel = "Critical";
      barClass = "bg-red-500";
    }
  }
  return { badgeClass, badgeLabel, barClass };
}

export default function CourseCard({ course, sessions, onEdit, onDelete }) {
  // Custom extraction functions
  const { total, percentage } = calculateCourseStats(sessions);
  const { badgeClass, badgeLabel, barClass } = calculateBadgeValues(
    course,
    percentage,
  );

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 flex flex-col gap-3">
      {/* Name, Code and Badge */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-gray-900">{course.name}</h3>
          <p className="text-xs text-gray-400">{course.code}</p>
        </div>
        <span
          className={`text-xs font-medium px-2 py-1 rounded-full shrink-0 ${badgeClass}`}
        >
          {badgeLabel}
        </span>
      </div>

      {/* Course Schedule */}
      {course.schedule && (
        <p className="text-sm text-gray-500">{course.schedule}</p>
      )}

      <div className="space-y-1">
        <div className="flex items-center gap-2">
          {/* Course Completion */}
          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${barClass}`}
              style={{ width: `${percentage ?? 0}%` }}
            />
          </div>

          {/* Completion Percentage */}
          <span className="text-xs font-medium text-gray-700 w-10 text-right">
            {percentage !== null ? `${percentage}%` : "—"}
          </span>
        </div>

        {/* Minimum Required Course */}
        <p className="text-xs text-gray-400">
          Min required: {course.threshold}% &middot; {total} session
          {total !== 1 ? "s" : ""} logged
        </p>
      </div>

      {(onEdit || onDelete) && (
        <div className="flex gap-3 pt-2 border-t border-gray-100">
          {/* Edit Button */}
          {onEdit && (
            <button
              onClick={() => onEdit(course)}
              className="text-xs text-blue-600 hover:underline"
            >
              Edit
            </button>
          )}

          {/* Delete Button */}
          {onDelete && (
            <button
              onClick={() => onDelete(course.id)}
              className="text-xs text-red-500 hover:underline"
            >
              Delete
            </button>
          )}
        </div>
      )}
    </div>
  );
}
