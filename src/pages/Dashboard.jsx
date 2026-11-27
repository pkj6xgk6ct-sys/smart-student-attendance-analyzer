import { Link } from "react-router-dom";
import CourseCard from "../components/CourseCard";

export default function Dashboard({ courses, attendanceSessions, deadlines }) {
  // Calculate week dates
  const now = new Date();
  const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  // Calculate upcoming deadlines
  const upcomingDeadlines = deadlines.filter((d) => {
    const due = new Date(d.dueDate);
    return due >= now && due <= weekFromNow && d.status !== "submitted";
  });

  // Calculate risks close to deadline
  const coursesAtRisk = courses.filter((course) => {
    const sessions = attendanceSessions.filter((s) => s.courseId === course.id);
    const total = sessions.length;
    if (total === 0) return false;
    const attended = sessions.filter(
      (s) => s.status === "present" || s.status === "late",
    ).length;
    const percentage = Math.round((attended / total) * 100);
    return percentage < course.threshold;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
          Your attendance overview at a glance
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Courses Title */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <p className="text-3xl font-bold text-gray-900">{courses.length}</p>
          <p className="text-xs text-gray-500 mt-1">Courses</p>
        </div>

        {/* Courses at Risk Count */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <p className="text-3xl font-bold text-red-500">
            {coursesAtRisk.length}
          </p>
          <p className="text-xs text-gray-500 mt-1">Below Threshold</p>
        </div>

        {/* Due this Week Count */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <p className="text-3xl font-bold text-yellow-500">
            {upcomingDeadlines.length}
          </p>
          <p className="text-xs text-gray-500 mt-1">Due This Week</p>
        </div>
      </div>

      <div>
        {/* Courses Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
            Courses
          </h2>
          <Link to="/courses" className="text-xs text-blue-600 hover:underline">
            Manage →
          </Link>
        </div>

        {/* New Course Card */}
        {courses.length === 0 ? (
          <div className="bg-white rounded-lg border border-dashed border-gray-300 p-10 text-center">
            <p className="text-gray-400 text-sm">No courses yet.</p>
            <Link
              to="/courses"
              className="mt-2 inline-block text-sm text-blue-600 hover:underline"
            >
              Add your first course →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                sessions={attendanceSessions.filter(
                  (s) => s.courseId === course.id,
                )}
              />
            ))}
          </div>
        )}
      </div>

      {/* Due this Week Card */}
      {upcomingDeadlines.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
              Due This Week
            </h2>
            <Link
              to="/deadlines"
              className="text-xs text-blue-600 hover:underline"
            >
              View all →
            </Link>
          </div>
          <div className="space-y-2">
            {upcomingDeadlines.map((d) => {
              const daysLeft = Math.ceil(
                (new Date(d.dueDate) - now) / (1000 * 60 * 60 * 24),
              );
              return (
                <div
                  key={d.id}
                  className="bg-white rounded-lg border border-gray-200 px-4 py-3 flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {d.title}
                    </p>
                    <p className="text-xs text-gray-400">{d.courseName}</p>
                  </div>
                  <span className="text-xs font-medium text-yellow-600">
                    {daysLeft === 0 ? "Due today" : `${daysLeft}d left`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
