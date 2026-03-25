import { useTaskStore } from "../Store/UseTaskStore";
import { useMemo } from "react";

const List = () => {
  const tasks = useTaskStore((s) => s.tasks);
  const filters = useTaskStore((s) => s.filters);

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (filters.status && t.status !== filters.status) return false;
      if (filters.priority && t.priority !== filters.priority) return false;
      if (filters.assignee && t.assigned !== filters.assignee) return false;

      if (
        filters.dueDate &&
        t.dueDate.slice(0, 10) !== filters.dueDate
      )
        return false;

      return true;
    });
  }, [tasks, filters]);

 
  const priorityColors = {
    low: "bg-green-100 text-green-700",
    medium: "bg-yellow-100 text-yellow-700",
    high: "bg-red-100 text-red-700",
    critical: "bg-purple-100 text-purple-700",
  };

  const statusColors = {
    todo: "bg-gray-100 text-gray-700",
    "in-progress": "bg-blue-100 text-blue-700",
    "in-review": "bg-orange-100 text-orange-700",
    done: "bg-green-100 text-green-700",
  };

  return (
    <div className="p-4 overflow-auto h-[calc(100vh-150px)]">
      
      <table className="w-full border-collapse bg-white rounded-xl overflow-hidden shadow">
        
        {/* Headings  */}
        <thead className="bg-gray-100 text-left text-sm">
          <tr>
            <th className="p-3">Title</th>
            <th className="p-3">Priority</th>
            <th className="p-3">Assignee</th>
            <th className="p-3">Due Date</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>

        {/* body*/}
        <tbody>
          {filteredTasks.length === 0 ? ( 
            <tr>
              <td colSpan={5} className="text-center p-6 text-gray-400">
                No tasks found. Try clearing filters.
              </td>
            </tr> ) : ( filteredTasks.map((task) => (
              <tr
                key={task.id}
                className="border-t text-sm hover:bg-gray-50 transition">
                {/* title */}
                <td className="p-3 font-medium">{task.title}</td>

                {/* priority */}
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs capitalize ${ priorityColors[task.priority] }`}>
                    {task.priority}
                  </span>
                </td>

                {/* assigned */}
                <td className="p-3">{task.assigned}</td>

                {/* dueDate */}
                <td className="p-3">
                  {new Date(task.dueDate).toLocaleDateString()}
                </td>

                {/* status */}
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs capitalize ${statusColors[task.status] }`}>
                    {task.status.replace("-", " ")}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default List;