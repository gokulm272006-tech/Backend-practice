import { useEffect, useState } from "react"


const FetchProducts= () => {

    const [showdata,setshowdata]=useState([])
    const[loading,setloading]=useState(true)

const fetchdata = async()=>{
    try {const res= await fetch(' https://dummyjson.com/products?limit=3')
        const  parasdata= await res.json()
        setshowdata(parasdata.products)

        setTimeout(() => {
            setloading(false)
        }, 1000);
        
    } catch (error) {
        console.log("Error",error)
    }
}

useEffect(()=>{
    fetchdata()
},[])

  return (
    <>
    <div className="flex justify-center gap-5">
       { showdata.map((e,i)=>(
          
  <div key={i} class="flex  space-x-4">
          <div className="w-72  rounded-lg  border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800" key={i}>
      {/* Product Image Placeholder */}
      <div className="mb-4 h-44 w-full rounded-md ">
        <img src={e.images} alt={e.image} />
      </div>

      {/* Category / Badge Placeholder */}
      <div className=" mt-20 mb-1 h-3 w-1/4 rounded ">{e.category}</div>

      {/* Product Title Placeholder */}
      <div className="mb-2 h-20 w-3/4 rounded ">{e.title}</div>

      {/* Description Lines Placeholder */}
      {/* <div className="mb-4 space-y-2">
        <div className="h-3 w-full rounded "></div>
        <div className="h-3 w-5/6 rounded "></div>
      </div> */}

      {/* Price & Button Placeholder */}
      <div className="flex items-center justify-between pt-2">
        <div className="h-6 w-16 rounded ">{e.price}</div>
        <div className="h-9 w-24 rounded-md "><button>Add to Cart</button></div>
      </div>
    </div>

       
      </div>

       
          
           
           
        

     

        ))}
      
    </div>
    </>
  )
}

export default FetchProducts