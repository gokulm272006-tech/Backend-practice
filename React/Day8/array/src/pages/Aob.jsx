import { useState } from "react"

const Aob = () => {

  const [arrobj,setarrobj]=useState([{Name:'goku',Age:20,salary:50000},
    {Name:'sandy',Age:21,salary:550000},
    {Name:'tom',Age:27,salary:70000},
    {Name:'dany',Age:20,salary:60000},
  ])

  const handleAdd=()=>{
     const copy=[...arrobj]

     const obj= {Name:'samy',Age:21,salary:650000}
     copy.push(obj)
     setarrobj(copy)
  }


  const handleupdate=(id)=>{
    const copy=[...arrobj]
    setarrobj(copy.map((e,i)=>i==id?{...e,Name:'gopal'}:e))
  }

  const handleDelete=(di)=>{
    const copy=[...arrobj]
    setarrobj(copy.filter((e,i)=>(i!==di&&e)))

  }

  return (
    <>
    <div className="bg-red-400 flex flex-col justify-center items-center gap-5 ">
      {arrobj.map((e,i)=>(
        <div key={i} className="bg-amber-100 flex p-5 gap-4 w-100">
          <p>{e.Name}</p>
           <p>{e.Age}</p>
            <p>{e.salary}</p>

            <button onClick={()=>handleupdate(i)} className='bg-black text-white p-1 rounded w-15 '>Update</button>
         <button onClick={()=>handleDelete(i)} className='bg-black text-white flex flex-col  items-center rounded p-1 w-15'>Delete</button>


        </div>
      ))}

        <div className="my-5">
          <button onClick={handleAdd} className='bg-black text-white  rounded w-15 '>Add</button>
        </div>
    </div>
    </>
  )
}

export default Aob