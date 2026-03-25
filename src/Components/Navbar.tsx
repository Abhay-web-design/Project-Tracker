type props = {
  setview:React.Dispatch<
    React.SetStateAction<"kanban" | "list" | "timeline">
  >;
}
const Navbar = ({setview}:props) => {
  
  return (
    <div className="w-full h-full p-4 flex items-center justify-between rounded-md shadow-xl">
       <div> <p className="text-2xl font-bold ">Project Tracker</p></div>
       <div className="w-1/2 lg:w-1/3"><ul className="flex items-center justify-between text-lg font-semibold ">
          <li onClick={()=>{setview("kanban")}}
          className="p-1.5 rounded-lg border border-gray-500 hover:bg-black hover:text-white hover:cursor-pointer">Kanban Board View </li>
          <li onClick={()=>{setview("list")}}
          className="p-1.5 rounded-lg border border-gray-500 hover:bg-black hover:text-white hover:cursor-pointer">List View</li>
          <li onClick={()=>{setview("timeline")}}
          className="p-1.5 rounded-lg border border-gray-500 hover:bg-black hover:text-white hover:cursor-pointer">Timeline / Gantt View </li>
        </ul>
        </div>
    </div>
  )
}

export default Navbar