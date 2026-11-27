import { Link } from "react-router-dom";
import AttendanceTrendChart from "../components/AttendanceTrendChart";
import StudyComparisonChart from "../components/StudyComparisonChart";
import RiskIndicator from "../components/RiskIndicator";

export default function Analytics({
  courses,
  attendanceSessions,
  studySessions,
  deadlines,
}) {
  return (
    <div className="space-y-6">
      {/* Analytics Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-sm text-gray-500 mt-1">
          Insights across your courses, attendance, and study sessions
        </p>
      </div>

      {/* Empty State for No Courses */}
      {courses.length === 0 ? (
        <div className="bg-white rounded-lg border border-dashed border-gray-300 p-10 text-center">
          <p className="text-gray-400 text-sm">No data yet.</p>
          <Link
            to="/courses"
            className="mt-2 inline-block text-sm text-blue-600 hover:underline"
          >
            Add a course to get started →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Risk Overview — full width, most actionable */}
          <RiskIndicator
            courses={courses}
            attendanceSessions={attendanceSessions}
            deadlines={deadlines}
          />

          {/* Charts — side by side on wider screens */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <AttendanceTrendChart
              courses={courses}
              attendanceSessions={attendanceSessions}
            />
            <StudyComparisonChart
              courses={courses}
              studySessions={studySessions}
            />
          </div>
        </div>
      )}
    </div>
  );
}
