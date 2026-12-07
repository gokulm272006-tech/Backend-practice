import { useState } from "react"


const Students = () => {
    const[students,setstudents]=useState([
  { id: 1, name: "Arun", marks: 75 },
  { id: 2, name: "Bala", marks: 85 },
  { id: 3, name: "Kumar", marks: 65 }
])

const handleAdd=()=>{
    setstudents((p)=>[...p,{id: 4, name: "sandy", marks: 95 }])
}
const handleEdit=()=>{
    setstudents((e)=> e.id!==2?mark=100:e)
}

const handleDelete=()=>{}
  return (
   <>
   <div className="flex flex-col justifiy-center items-center gap-2">
    {students.map((e,i)=>(
        <div key={i}>
            <h2>{e.name}</h2>
            <h2>{e.marks}</h2>
        </div>
    ))}
    <button className="bg-blue-300 p-1 rounded" onClick={handleAdd}>add</button>
    <button className="bg-red-300 p-1 rounded" onClick={handleEdit}>edit</button>
    <button className="bg-yellow-300 p-1 rounded" onClick={handleDelete}>delete</button>

   </div>
   </>
  )
}

export default Students