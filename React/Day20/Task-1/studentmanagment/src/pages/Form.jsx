import { useRef, useState } from "react"


const Form = () => {
     const refname=useRef(null)
        const email=useRef(null)
        const age=useRef(null)

       
      const [showdata,setshowdata]=useState([])
      const [click,setclick]=useState([])

   

    const handleChange=(e)=>{
       
  e.preventdefault();
  setshowdata.current.value()
  console.log(showdata)



    }

    const handledata=()=>{
        setshowdata.target.value()
    }
    const handleclick=()=>{

    }



    return (
        <>
            <div className="bg-black  h-150 flex flex-col gap-10 items-center justify-center ">
                <h1 className="text-white text-bold">Form</h1>
               <form onSubmit={handleChange}  className=" bg-red-300 flex flex-col items-center gap-10 border-2 rounded-2xl p-10">
                 
                    <input ref={refname} onChange={handledata} type="text" placeholder="Enter Name" />
                    <input ref={email}  onChange={handledata} type="email" placeholder="Enter Email" />
                    <input ref={age}  onChange={handledata} type="number" placeholder="Enter Age" />
                    <select  onChange={handledata} name="" id="">
                        <option value="">Select one...</option>
                        <option value="">Mern</option>
                        <option value="">python</option>
                        <option value="">java</option>
                    </select>
                    <submit onchange={handleclick()}>Save</submit>
               </form>
               

            </div>
        </>
    )
}

export default Form