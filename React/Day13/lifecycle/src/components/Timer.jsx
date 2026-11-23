import { useState } from "react"


const Timer = () => {
    const [state,setsate]=useState([])

const user = async()=>{
    try{
        const responce= await fetch('https://dummyjson.com/products?limit=3')
        const data = await responce.json()
        setsate(data.products)
       
    }
     catch (error) {
        console.log("Error:", error);
    }

   }
   user();

  return (
   <>

   <div className="flex justify-center">
    <p className=" bg-black text-white p-1 w-50 rounded flex justify-center  items-center my-10">Total Product:{state.length}</p>
   </div>
   <div className=" flex justify-center gap-7 h-100 items-center">{state.map((e)=>(
    <div className="bg-blue-500 w-60 p-2 rounded flex flex-col items-center" key={e.id}>
        <img src={e.images} alt="" className="w-30"/>
        <h2 className="bg-black text-white p-1 rounded ">{e.title}</h2>
      
    </div>
   ))}</div>
   </>
  )
}

export default Timer