import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = [
  "#2563eb",
  "#111827",
  "#16a34a",
  "#dc2626",
  "#7c3aed",
  "#ea580c",
];

function PlatformChart({ data = [] }) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-5 h-[380px] flex flex-col">
        <h2 className="text-xl font-bold mb-4">
          Platform Distribution
        </h2>

        <div className="flex-1 flex items-center justify-center text-gray-500">
          No publication data available.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h2 className="text-xl font-bold mb-5">
        Platform Distribution
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PlatformChart;