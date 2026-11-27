import { todayISO } from "../lib/date";

function getRiskLevel(score) {
  if (score >= 4)
    return { label: "High Risk", class: "bg-red-100 text-red-700" };
  if (score >= 2)
    return { label: "Medium Risk", class: "bg-yellow-100 text-yellow-700" };
  return { label: "Low Risk", class: "bg-green-100 text-green-700" };
}

export default function RiskIndicator({
  courses,
  attendanceSessions,
  deadlines,
}) {
  const today = todayISO();

  // Compute a risk score per course
  const rows = courses.map((course) => {
    const sessions = attendanceSessions.filter((s) => s.courseId === course.id);
    const total = sessions.length;
    const attended = sessions.filter(
      (s) => s.status === "present" || s.status === "late",
    ).length;
    const percentage = total > 0 ? Math.round((attended / total) * 100) : null;

    // Attendance risk: 0 = good, 1 = at risk, 2 = critical
    let attendanceScore;
    if (percentage === null) {
      attendanceScore = 0;
    } else if (percentage >= course.threshold) {
      attendanceScore = 0;
    } else if (percentage >= course.threshold - 10) {
      attendanceScore = 1;
    } else {
      attendanceScore = 2;
    }

    // Overdue deadlines risk: 0 = none, 1 = one, 2 = two or more
    const overdueCount = deadlines.filter(
      (d) =>
        d.courseId === course.id &&
        d.status !== "submitted" &&
        d.dueDate < today,
    ).length;
    const deadlineScore = overdueCount === 0 ? 0 : overdueCount === 1 ? 1 : 2;

    const totalScore = attendanceScore + deadlineScore;
    const risk = getRiskLevel(totalScore);

    return { course, percentage, overdueCount, risk };
  });

  if (courses.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-2">
          Risk Overview
        </h3>
        <p className="text-sm text-gray-400">No courses added yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3">
      {/* Risk Header */}
      <h3 className="text-sm font-semibold text-gray-700">Risk Overview</h3>

      {/* Per-Course Risk Rows */}
      <div className="divide-y divide-gray-100">
        {rows.map(({ course, percentage, overdueCount, risk }) => (
          <div
            key={course.id}
            className="flex items-center justify-between gap-3 py-2.5"
          >
            <div className="min-w-0">
              {/* Course Name */}
              <p className="text-sm font-medium text-gray-800 truncate">
                {course.name}
              </p>
              {/* Risk Sub-Details */}
              <p className="text-xs text-gray-400">
                Attendance: {percentage !== null ? `${percentage}%` : "No data"}{" "}
                · Overdue deadlines: {overdueCount}
              </p>
            </div>
            {/* Risk Badge */}
            <span
              className={`text-xs font-medium px-2 py-1 rounded-full shrink-0 ${risk.class}`}
            >
              {risk.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
