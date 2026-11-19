import { useNavigate, useParams } from "react-router-dom";


const SingleProduct = () => {

    const navigate=useNavigate()


         const datas=[{ProductName:"goku",Price:80000},
   {ProductName:"phone",Price:30000},
   {ProductName:"lap",Price:40000},
   {ProductName:"mouse",Price:309000},
   {ProductName:"monitor",Price:330000},
   {ProductName:"table",Price:55000}
   ];

       const{id}=useParams()

   const copy=datas.find((e,i)=>i==id)
  return (
   <>
   <div>
    <button onClick={()=>navigate(-1)} className="bg-black text-white rounded">Back</button>
     <div>
    <h1>{copy.ProductName}</h1>
    <p>{copy.Price}</p>
   </div>
  </div>
   </>
  )
}

export default SingleProduct