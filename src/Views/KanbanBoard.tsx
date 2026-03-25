import ColumnBar from "../Components/ColumnBar"
import { useState } from "react";
import type { Status } from "../types";

const KanbanBoard = () => {
  const columns:{ title: string; status: Status }[]  = [
  { title: "To Do", status: "todo" },
  { title: "In Progress", status: "in-progress" },
  { title: "In Review", status: "in-review" },
  { title: "Done", status: "done" },
];
const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  return (
    <div className="flex gap-4 p-4 h-[calc(100vh-150px)]">
      
    {columns.map((col)=>{
      return <ColumnBar key={col.status}
        title={col.title}
        status={col.status}
        draggedTaskId={draggedTaskId}
          setDraggedTaskId={setDraggedTaskId} />
    })}
    </div>
  )
}

export default KanbanBoard