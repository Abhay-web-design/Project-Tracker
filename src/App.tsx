import FilterBar from "./Components/FilterBar"
import Navbar from "./Components/Navbar"
import KanbanBoard from "./Views/KanbanBoard"
import { useState } from "react"
import List from "./Views/List"
import TimeLine from "./Views/TimeLine"



const App = () => {
  const [view, setView] = useState<"kanban" | "list" | "timeline">("kanban");
  return (
    <div className="w-full h-full">
    <Navbar setview = {setView} />
    <FilterBar />
   {view === "kanban" && <KanbanBoard />}
   {view === "list" && <List />}
   {view === "timeline" && <TimeLine />}
   

    </div>
  )
}

export default App