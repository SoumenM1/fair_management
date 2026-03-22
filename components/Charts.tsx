"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  ResponsiveContainer,
  Legend,
} from "recharts";

const yearlyData = [
  { name: "Fairs", lastYear: 50, thisYear: 70 },
  { name: "Visitors", lastYear: 40, thisYear: 65 },
  { name: "Donations", lastYear: 80, thisYear: 90 },
];

const monthlyData = [
  { month: "Jan", visitors: 40 },
  { month: "Feb", visitors: 30 },
  { month: "Mar", visitors: 50 },
  { month: "Apr", visitors: 35 },
  { month: "May", visitors: 60 },
  { month: "Jun", visitors: 75 },
];

export default function Charts() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Annual Chart */}
      <div className="bg-white rounded-2xl shadow-sm p-5">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="font-semibold text-lg">Annual Statistics</h3>
            <p className="text-sm text-gray-500">
              Compare last year vs this year
            </p>
          </div>

          <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
            2025 vs 2026
          </span>
        </div>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={yearlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="lastYear" fill="#6366f1" radius={[6, 6, 0, 0]} />
              <Bar dataKey="thisYear" fill="#22c55e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Chart */}
      <div className="bg-white rounded-2xl shadow-sm p-5">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="font-semibold text-lg">Current Year Visitors</h3>
            <p className="text-sm text-gray-500">Monthly growth analytics</p>
          </div>

          <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
            2026
          </span>
        </div>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="visitors"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}