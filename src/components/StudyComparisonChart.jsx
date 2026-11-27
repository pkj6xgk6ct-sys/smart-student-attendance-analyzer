import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function StudyComparisonChart({ courses, studySessions }) {
  // Sum completed study hours per course
  const data = courses.map((course) => {
    const completedSessions = studySessions.filter(
      (s) => s.courseId === course.id && s.completed,
    );
    const totalMinutes = completedSessions.reduce(
      (sum, s) => sum + s.duration,
      0,
    );
    return {
      name: course.code || course.name,
      hours: Math.round((totalMinutes / 60) * 10) / 10,
    };
  });

  const hasData = data.some((d) => d.hours > 0);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3">
      {/* Chart Header */}
      <h3 className="text-sm font-semibold text-gray-700">
        Study Hours by Course
      </h3>

      {/* Chart or Empty State */}
      {!hasData ? (
        <p className="text-sm text-gray-400 py-6 text-center">
          No completed study sessions yet.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart
            data={data}
            margin={{ top: 5, right: 10, left: -15, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} unit="h" />
            <Tooltip formatter={(value) => [`${value}h`, "Study Time"]} />
            <Bar dataKey="hours" fill="#8b5cf6" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
