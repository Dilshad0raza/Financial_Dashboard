import { useState } from "react";
import { transactions as data } from "./data/MockData";

import SummaryCards from "./components/SummaryCards";
import Charts from "./components/Charts";
import TransactionsTable from "./components/Transactions";
import RoleSwitcher from "./components/RoleSwitcher";
import Insights from "./components/Insight";

export default function App() {
  const [role, setRole] = useState("viewer");
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen transition">


        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold dark:text-white">
            Finance Dashboard
          </h1>

          
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-4 py-2 rounded bg-black text-white dark:bg-white dark:text-black"
          >
            {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
          </button>
        </div>

        <RoleSwitcher role={role} setRole={setRole} />

        <SummaryCards transactions={data} />

        <Charts transactions={data} />

        <TransactionsTable transactions={data} role={role} />

        <Insights transactions={data} />
      </div>
    </div>
  );
}