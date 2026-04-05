import {PieChart,Pie,Cell,LineChart,Line,XAxis,YAxis,Tooltip,Legend,ResponsiveContainer} from "recharts";

export default function Charts({ transactions = [] }) {
  if (transactions.length === 0)
    return (
      <div className="mt-6 text-center text-gray-500 dark:text-gray-400">
        No chart data
      </div>
    );

  const categoryData = Object.values(
    transactions.reduce((acc, curr) => {
      if (curr.type === "expense") {
        acc[curr.category] =
          acc[curr.category] || { name: curr.category, value: 0 };
        acc[curr.category].value += curr.amount;
      }
      return acc;
    }, {})
  );

  const lineData = transactions.map((t) => ({
    date: t.date,
    amount: t.amount,
  }));

  const colors = ["#facc15", "#34d399", "#60a5fa", "#f87171"];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      
     
      <div
        className="bg-white dark:bg-gray-800 
                   border border-gray-200 dark:border-gray-700
                   p-5 rounded-xl shadow-md transition"
      >
        <h2 className="font-bold mb-3 text-gray-800 dark:text-white">
          Spending Breakdown
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
            >
              {categoryData.map((entry, i) => (
                <Cell key={i} fill={colors[i % colors.length]} />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                backgroundColor: "#1f2937",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
              }}
            />

            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div
        className="bg-white dark:bg-gray-800 
                   border border-gray-200 dark:border-gray-700
                   p-5 rounded-xl shadow-md transition"
      >
        <h2 className="font-bold mb-3 text-gray-800 dark:text-white">
          Trend
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={lineData}>
            
            <XAxis 
              dataKey="date" 
              stroke="#9ca3af" 
            />

            <YAxis 
              stroke="#9ca3af" 
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#1f2937",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
              }}
            />

            <Legend />

            <Line
              type="monotone"
              dataKey="amount"
              stroke="#6366f1"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}