type Props ={
  title:string,
  count:number
}
const KanbanHeader = ({title,count}:Props) => {
  return (
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-semibold text-lg">{title}</h2>
        <span className="text-sm bg-gray-300 px-2 py-1 rounded">
        {count}
        </span>
      </div>
  )
}

export default KanbanHeader