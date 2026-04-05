export default function Insight({ transactions = [] }) {
  const expenses = transactions.filter((t) => t.type === "expense");

  const highest = expenses.reduce(
    (max, curr) =>
      curr.amount > (max?.amount || 0) ? curr : max,
    null
  );

  return (
    <div
      className="mt-6 bg-white dark:bg-gray-800 
                 border border-gray-200 dark:border-gray-700
                 p-5 shadow-md rounded-xl transition"
    >
      <h2 className="font-bold mb-3 text-gray-800 dark:text-white text-lg">
        Insights
      </h2>

      {highest ? (
        <p className="text-gray-700 dark:text-gray-300">
          💸 Highest Spending:{" "}
          <span className="font-semibold text-red-500 dark:text-red-400">
            {highest.category}
          </span>{" "}
          <span className="font-bold text-gray-900 dark:text-white">
            (₹{highest.amount})
          </span>
        </p>
      ) : (
        <p className="text-gray-500 dark:text-gray-400">
          No expense data available
        </p>
      )}
    </div>
  );
}