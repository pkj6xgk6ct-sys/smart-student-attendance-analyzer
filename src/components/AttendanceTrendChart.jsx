import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";
import { formatDate } from "../lib/date";

export default function AttendanceTrendChart({ courses, attendanceSessions }) {
  // State hook for selected course
  const [selectedCourseId, setSelectedCourseId] = useState(
    courses[0]?.id ?? "",
  );

  const course = courses.find((c) => c.id === selectedCourseId);

  // Sort course sessions chronologically
  const courseSessions = attendanceSessions
    .filter((s) => s.courseId === selectedCourseId)
    .sort((a, b) => a.date.localeCompare(b.date));

  // Build cumulative attendance percentage per session
  let attended = 0;
  const data = courseSessions.map((s, i) => {
    if (s.status === "present" || s.status === "late") attended++;
    return {
      session: i + 1,
      date: formatDate(s.date),
      percentage: Math.round((attended / (i + 1)) * 100),
    };
  });

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3">
      {/* Chart Header and Course Selector */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h3 className="text-sm font-semibold text-gray-700">
          Attendance Trend
        </h3>
        <select
          value={selectedCourseId}
          onChange={(e) => setSelectedCourseId(e.target.value)}
          className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Chart or Empty State */}
      {data.length === 0 ? (
        <p className="text-sm text-gray-400 py-6 text-center">
          No attendance data for this course yet.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <LineChart
            data={data}
            margin={{ top: 5, right: 20, left: -15, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="session"
              tick={{ fontSize: 11 }}
              label={{
                value: "Session",
                position: "insideBottom",
                offset: -2,
                fontSize: 11,
              }}
            />
            <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} unit="%" />
            <Tooltip
              formatter={(value) => [`${value}%`, "Attendance"]}
              labelFormatter={(label, payload) =>
                payload?.[0]?.payload?.date ?? `Session ${label}`
              }
            />
            {/* Threshold Reference Line */}
            <ReferenceLine
              y={course?.threshold ?? 75}
              stroke="#f59e0b"
              strokeDasharray="4 4"
              label={{
                value: `${course?.threshold ?? 75}%`,
                position: "right",
                fontSize: 11,
                fill: "#f59e0b",
              }}
            />
            <Line
              type="monotone"
              dataKey="percentage"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
