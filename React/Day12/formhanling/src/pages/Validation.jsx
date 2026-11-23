import { useState } from "react"

const Validation = () => {

    const[showdata,setshowdata]=useState('')

    const handlechange= (e)=>{
        setshowdata(e.target.value)
    }
  return (
   <>
   
   <div className="flex justify-center mt-10">
    <input onChange={handlechange} type="text" trim />
    <input type="date" />
    <select name="" id="">
        <option value="">Pending</option>
        <option value="">in progress</option>
        <option value="">Completed</option>
    </select>
    </div>
    </>
  )
}

export default Validation