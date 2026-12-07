import { useEffect, useState } from "react"


const Search = () => {
    const[showdata,setshowdata]=useState([])
    const[search,setsearch]=useState('')

    const fetchdata = async()=>{
        try {
            const res = await fetch('https://dummyjson.com/products')
            const data = await res.json()
            setshowdata(data.products)

            
        } catch (error) {
            console.log("error",error)
        }

    }
      useEffect(()=>{
            fetchdata()
        },[])


    const handlechange = (e) => {
            setsearch(e.target.value)

        }

        let searchdata=[...showdata]

        if (search) {
             searchdata=searchdata.filter((e)=>e.title.toLowerCase().includes(search.toLowerCase()))
            }
        
  return (
    <>
    <div>
        <input type="text" placeholder="search..." onChange={handlechange} />
        <select>
            <option value=""></option>
        </select>
    </div>
    <div>
        {searchdata.map((e,i)=>(
            <div  key={i}>
                <p>{e.title}</p>
            </div>
        ))}
    </div>
    </>
  )
}

export default Search