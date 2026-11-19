import React, { useState } from 'react'

const Arr = () => {

    const [arr,setarr]=useState(['goku','sandy','tommy','brownny'])
     const change=()=>{
        let copy=[...arr]
        copy.push("ravi")
        setarr(copy)
     }

     const update=(id)=>{
         let copy=[...arr]

        setarr(copy.map((e,i)=>i==id?'ram':e))

     }
     const handleDelete=(id)=>{
         let copy=[...arr]
      
         setarr(copy.filter((e,i)=>(i !==id&&e)))
     }

  return (
    <>
   {arr.map((e,i)=>(
     <div className='flex gap-10 my-5 justify-center'>
        <p key={i}>{e}</p>
        <button onClick={()=>update(i)} className='bg-black text-white p-1 rounded w-15 '>Update</button>
         <button onClick={()=>handleDelete(i)} className='bg-black text-white flex flex-col  items-center rounded p-1 w-15'>Delete</button>

        </div>

    ))}
    <div className='flex justify-center items-center  my-10'>
      <button onClick={()=>change()} className='bg-black text-white  rounded w-15'>Add</button>
    
    </div>
    </>
  )
}

export default Arr