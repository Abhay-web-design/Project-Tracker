import type { Task } from "../types";
import { useState } from "react";
type Props = {
  task: Task;
  setDraggedTaskId: (id: string) => void;
};
const TaskCard = ({ task, setDraggedTaskId }:Props) => {
  const [isDragging, setIsDragging] = useState(false);
  const priorityColors = {
  low: "bg-green-400",
  medium: "bg-yellow-400",
  high: "bg-red-400",
  critical: "bg-purple-500",
};
  return (
      <div draggable
      onDragStart={()=>{
        setDraggedTaskId(task.id);
        setIsDragging(true);
     }}
     onDragEnd={() => setIsDragging(false)}
      className={`p-3 rounded-xl shadow-sm border cursor-grab transition-all hover:shadow-md hover:scale-[1.02]
                  ${isDragging ? "opacity-50 scale-95" : "bg-white"}`}>
      {/* Title */}
      <h3 className="font-medium mb-2">{task.title}</h3>

      {/* Bottom Row */}
      <div className="flex justify-between items-center text-sm">
        
        {/* Avatar */}
        <div className="w-8 h-8 flex items-center justify-center bg-blue-500 text-white rounded-full">
          {task.assigned[0]}
        </div>

        {/* Priority */}
        <span
            className={`text-white px-2 py-1 rounded text-xs ${
              priorityColors[task.priority]
            }`}
          >
        {task.priority}
        </span>
      </div>

      {/* Due Date */}
      <div
        className={`mt-2 text-xs text-gray-500`}
      >
      {task.dueDate}
      </div>
    </div>
  )
}

export default TaskCard