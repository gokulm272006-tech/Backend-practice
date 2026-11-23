import { useEffect, useState } from "react"

const Count = () => {
    const[count,setcount]=useState(0)
    const handleClick=()=>{
        const timer= setInterval(() => {
            setcount((p)=>p+1)
            
        }, 1000);

        return()=>{
            clearInterval(timer);
        }
    }
    // useEffect(()=>{ 
    //    const timer= setInterval(() => {
    //         setcount((p)=>p+1)
            
    //     }, 1000);

    //     return()=>{
    //         clearInterval(timer);
    //     }
    // },[])
  return (
    <>
    <div className=" bg-black flex flex-col items-center gap-5 p-2 w-100 justify-center mt-20">
        <p className="text-white">timer:{count}</p>
        <button onClick={handleClick} className="bg-green-300 p-2 rounded">start</button>
    </div>
    </>
  )
}

export default Count