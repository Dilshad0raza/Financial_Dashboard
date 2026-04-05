export default function RoleSwitcher({ role, setRole }) {
  return (
    <div className="mb-4 flex flex-col md:flex-row items-start md:items-center gap-3">
      
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
        Select Role:
      </label>

      <select
        className="border border-gray-300 dark:border-gray-600 
                   p-2 px-3 rounded-lg 
                   bg-white dark:bg-gray-800 
                   text-gray-800 dark:text-white 
                   shadow-sm
                   focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-300
                   transition"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
}