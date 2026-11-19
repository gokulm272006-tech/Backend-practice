import { useNavigate, useParams } from "react-router-dom"


const Singleproduct = () => {

    const navigate=useNavigate()

    const datas = [{ Name: "Goku", price: 200 },
    { Name: "Bombastic", price: 700 },
    { Name: "Tommy", price: 2090 },
    { Name: "Blaky", price: 800 },
    { Name: "Brownny", price: 500 }
    ]


     const{id}=useParams()

   const copy=datas.find((e,i)=>i==id)
  return (
    <>
      <div>
    <button onClick={()=>navigate(-1)} className="bg-black text-white rounded">Back</button>
     <div>
    <h1>{copy.Name}</h1>
    <p>{copy.price}</p>
   </div>
  </div>
   </>
    
  )
}

export default Singleproduct