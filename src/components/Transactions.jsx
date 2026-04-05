import { useState } from "react";

export default function Transactions({ transactions = [], role }) {
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState(null);

  const filtered = transactions
    .filter((t) => {
      const query = search.toLowerCase();

      return (
        t.category.toLowerCase().includes(query) ||
        t.type.toLowerCase().includes(query) ||
        t.date.toLowerCase().includes(query) ||
        String(t.amount).includes(query)
      );
    })
    .sort((a, b) => {
      if (sortOrder === "asc") return a.amount - b.amount;
      if (sortOrder === "desc") return b.amount - a.amount;
      return 0;
    });

  return (
    <div className="mt-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md transition">
      
     
      <input
        placeholder="Search (date, amount, category, type...)"
        className="border border-gray-300 dark:border-gray-600 
                   p-2 mb-4 w-full rounded-lg 
                   bg-white dark:bg-gray-700 
                   text-gray-800 dark:text-gray-100
                   placeholder-gray-400 dark:placeholder-gray-300
                   focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-300 transition"
        onChange={(e) => setSearch(e.target.value)}
      />

     
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden text-sm">
          
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-700 text-left text-gray-700 dark:text-gray-200">
              <th className="p-3">Date</th>

              <th
                className="p-3 cursor-pointer select-none"
                onClick={() =>
                  setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                }
              >
                Amount{" "}
                {sortOrder === "asc"
                  ? "⬆️"
                  : sortOrder === "desc"
                  ? "⬇️"
                  : ""}
              </th>

              <th className="p-3">Category</th>
              <th className="p-3">Type</th>
              {role === "admin" && <th className="p-3">Action</th>}
            </tr>
          </thead>

          <tbody>
            {filtered.length > 0 ? (
              filtered.map((t) => (
                <tr
                  key={t.id}
                  className="border-t border-gray-200 dark:border-gray-700 
                             text-center 
                             hover:bg-gray-50 dark:hover:bg-gray-700 
                             transition"
                >
                  <td className="p-3 text-gray-700 dark:text-gray-200">
                    {t.date}
                  </td>

                  <td className="p-3 font-semibold text-gray-800 dark:text-white">
                    ₹{t.amount}
                  </td>

                  <td className="p-3 text-gray-700 dark:text-gray-300">
                    {t.category}
                  </td>

                  <td
                    className={`p-3 font-medium ${
                      t.type === "income"
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-500 dark:text-red-400"
                    }`}
                  >
                    {t.type}
                  </td>

                  {role === "admin" && (
                    <td className="p-3">
                      <button
                        className="bg-blue-500 text-white px-3 py-1 rounded-lg 
                                   hover:bg-blue-600 dark:hover:bg-blue-700 
                                   transition"
                        onClick={() =>
                          alert(`Edit clicked for ${t.category}`)
                        }
                      >
                        Edit
                      </button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={role === "admin" ? 5 : 4}
                  className="p-4 text-center text-gray-500 dark:text-gray-400"
                >
                  No data found
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}