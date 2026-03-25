import { useTaskStore } from "../Store/UseTaskStore";
import { useMemo } from "react";

const TimeLine = () => {
  const tasks = useTaskStore((s) => s.tasks);
  const filters = useTaskStore((s) => s.filters);

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (filters.status && t.status !== filters.status) return false;
      if (filters.priority && t.priority !== filters.priority) return false;
      if (filters.assignee && t.assigned !== filters.assignee) return false;
      if ( filters.dueDate && t.dueDate.slice(0, 10) !== filters.dueDate) return false;

      return true;
    });
  }, [tasks, filters]);

  const today = new Date();

  const getOffset = (date: string) => {
    const d = new Date(date);
    const diff = (d.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
    return diff * 40; 
  };

  return (
    <div className="flex h-[calc(100vh-150px)] overflow-hidden">
      
      {/* LEFT SIDE */}
      <div className="w-1/4 bg-gray-100 p-3 overflow-y-auto">
        {filteredTasks.length === 0 ? (
          <div className="text-center text-gray-400 mt-10">
            No tasks to display
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div
              key={task.id}
              className="h-12 flex items-center border-b text-sm px-2"
            >
              {task.title}
            </div>
          ))
        )}
      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 overflow-auto relative bg-white">
        <div className="relative" style={{ width: "2000px" }}>
          
          {/* TODAY LINE */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-red-500"
            style={{ left: "0px" }}
          />

          {/* TASK BARS */}
          {filteredTasks.map((task, index) => {
            const durationDays = 2; 
              const due = new Date(task.dueDate);

              const start = new Date(due);
              start.setDate(due.getDate() - durationDays);

              const startOffset = getOffset(start.toISOString());
              const endOffset = getOffset(task.dueDate);

              const width = Math.max(endOffset - startOffset, 20);
            return (
              <div
                key={task.id}
                className="absolute h-8 rounded bg-blue-500 text-white text-xs flex items-center px-2"
                style={{
                  top: `${index * 50 + 20}px`,
                  left: `${startOffset}px`,
                  width: `${width}px`,
                }}
              >
                {task.title}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TimeLine;