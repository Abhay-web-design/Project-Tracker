import { useTaskStore } from "../Store/UseTaskStore";


const FilterBar = () => {
  const tasks = useTaskStore((s) => s.tasks);
  const priorities = [...new Set(tasks.map((t) => t.priority))];
  const assigned = [...new Set(tasks.map((t) => t.assigned))].sort();
  const statuses = [...new Set(tasks.map((t) => t.status))];
   const setFilters = useTaskStore((s) => s.setFilters);
  const clearFilters = useTaskStore((s) => s.clearFilters);
  return (
  <div className=" mt-2 w-full p-3 rounded-xl shadow-md flex justify-between items-center">
        <h2 className="text-lg font-semibold">Filter</h2>

      <div className="flex flex-wrap gap-4 items-center">
        {/* Status */}
        <div className="flex items-center gap-2">
          <span className="text-lg">Status:</span>
          <select onChange={(e) => setFilters({ status: e.target.value as any })}
           className=" border border-gray-700 rounded-lg px-3 py-2 text-sm">
          <option value="">All</option>
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
          </select>
        </div>

        {/* Priority */}
        <div className="flex items-center gap-2">
          <span className="text-lg">Priority:</span>
          <select onChange={(e) => setFilters({ priority: e.target.value as any })}
           className=" border border-gray-700 rounded-lg px-3 py-2 text-sm">
            <option value="">All</option>
          {priorities.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {/* Assigned */}
        <div className="flex items-center gap-2">
          <span className="text-lg">Assigned:</span>
          <select  onChange={(e) => setFilters({ assignee: e.target.value })}
          className=" border border-gray-700 rounded-lg px-3 py-2 text-sm">
            <option value="">All</option>
           {assigned.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
          </select>
        </div>

        {/* Due Date */}
        <div className="flex items-center gap-2">
          <span className="text-lg">Due Date:</span>
          <input
            type="date"
            onChange={(e) => setFilters({ dueDate: e.target.value }) }
            className=" border border-gray-700 rounded-lg px-3 py-2 text-sm"
          />
        </div>

      </div>
       
      <div>
        <button onClick={clearFilters}
        className=" border border-gray-500 hover:bg-black hover:text-white hover:cursor-pointer  text-sm px-4 py-2 rounded-lg">
          Clear
        </button> 
      </div>
    </div>
  )
}

export default FilterBar