import { useState, useMemo } from "react";
import { useTaskStore } from "../Store/UseTaskStore";
import KanbanHeader from "./KanbanHeader";
import TaskCard from "./TaskCard";
import type { Status } from "../types";


type Props = {
  title: string;
  status: Status;
  draggedTaskId: string | null;
setDraggedTaskId: (id: string | null) => void;
};


const ColumnBar = ({title,status, draggedTaskId,setDraggedTaskId}:Props) => {

 const tasks = useTaskStore((s) => s.tasks);
 const filters = useTaskStore((s) => s.filters);

 const filteredTasks = useMemo(() => {
  return tasks.filter((t) => {
    if (filters.status && t.status !== filters.status) return false;
    if (filters.priority && t.priority !== filters.priority) return false;
    if (filters.assignee && t.assigned !== filters.assignee) return false;
    if ( filters.dueDate && t.dueDate.slice(0, 10) !== filters.dueDate ) return false;

    return true;
  });
}, [tasks, filters]);

const columnTasks = filteredTasks.filter(
  (t) => t.status === status
);

  const updateTaskStatus = useTaskStore((s)=>s.updateTaskStatus);
  const [isOver, setIsOver] = useState(false);

  
  return (
   <div onDragOver={(e)=>{e.preventDefault()
    setIsOver(true)
   }} 
   onDragLeave={()=>{setIsOver(false)}}
       onDrop={()=>{
          if (draggedTaskId) {
          updateTaskStatus(draggedTaskId, status as any);
          setDraggedTaskId(null);
        }
        setIsOver(false);
       }}
       className={`flex flex-col rounded-xl w-1/4 p-3 transition-all
    ${isOver ? "bg-blue-100 border-2 border-blue-400" : "bg-gray-100"}
  `}>
    
         <KanbanHeader title = {title} count={filteredTasks.filter(t => t.status === status).length}/>

      {/* Task List */}
          <div className="flex-1 overflow-y-auto space-y-3">
              {columnTasks.length === 0 ? (
                <div className="text-center text-gray-400 mt-10">
                  No tasks here 🎉
                </div>
              ) : (
                columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    setDraggedTaskId={setDraggedTaskId}
                  />
                ))
              )}
            

      </div>

    </div>
  )
}

export default ColumnBar