export default function SummaryCards({ transactions = [] }) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + (b.amount || 0), 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + (b.amount || 0), 0);

  const balance = income - expense;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card title="Balance" value={balance} type="balance" />
      <Card title="Income" value={income} type="income" />
      <Card title="Expense" value={expense} type="expense" />
    </div>
  );
}

function Card({ title, value, type }) {
  const color =
    type === "income"
      ? "text-green-600 dark:text-green-400"
      : type === "expense"
      ? "text-red-500 dark:text-red-400"
      : "text-blue-600 dark:text-blue-400";

  return (
    <div
      className="bg-white dark:bg-gray-800 
                 border border-gray-200 dark:border-gray-700
                 shadow-md hover:shadow-lg 
                 p-5 rounded-xl transition duration-300"
    >
      <h2 className="text-gray-500 dark:text-gray-400 text-sm mb-1">
        {title}
      </h2>

      <p className={`text-2xl font-bold ${color}`}>
        ₹{value}
      </p>
    </div>
  );
}