import { useEffect, useMemo, useState } from "react"
import Search from "./Search"


const Fetch = () => {
    const[search,setsearch]=useState('')
    const[showdata,setshowdata]=useState([])

    const fetchData =async()=>{
        try {
            const res =await fetch('https://dummyjson.com/products')

            const getData=await res.json()
            setshowdata(getData.products)
        } catch (error) {
            console.log('Error:',error)
            
        }
    }

    useEffect(()=>{
        fetchData()
},[])


    

    const handlechange=(e)=>{
      setsearch (e.target.value)
    }
 const btn=useMemo(()=>{
 let copy =[...showdata]
 return copy.filter((e)=>( e.title.toLowerCase().includes(search.toLowerCase())))

 },[showdata,search])
  return (
    <>
    <div>
        <input onChange={handlechange} type="text" />
        {btn.map((e,i)=>(
            <Search 
            key={i}
            data={e}/>
            
        ))}
    </div>
    
    </>
  )
}

export default Fetch