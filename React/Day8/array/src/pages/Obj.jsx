import { useState } from "react"


const Obj = () => {

  const [obj,setobj]=useState({Name:'gokul',Age:99,salary:99000})

  const handlechange=()=>{
    setobj({...obj,role:'developer'})
  }

  return (
    <>
    <div className="bg-gray-300 flex justify-center flex-col items-center gap-10 p-5">
      <p>{obj.Name}</p>
       <p>{obj.Age}</p>
        <p>{obj.salary}</p>
        <p>{obj.role}</p>

        <button onClick={handlechange} className="bg-blue-600 text-white p-1 rounded w-20">add</button>
    </div>
    </>
  )
}

export default Obj