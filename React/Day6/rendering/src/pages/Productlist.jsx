import { useNavigate, useParams } from "react-router-dom";


const Productlist = () => {
      const datas=[{ProductName:"goku",Price:80000},
   {ProductName:"phone",Price:30000},
   {ProductName:"lap",Price:40000},
   {ProductName:"mouse",Price:309000},
   {ProductName:"monitor",Price:330000},
   {ProductName:"table",Price:55000}
   ];

   const navigate= useNavigate()

   const buynow=(id)=>{
    navigate(`/SingleProduct/${id}`)
   }


  return (
   <>

   
  
 <div className="bg-amber-400 flex gap-4  justify-evenly rounded-2xl p-50">
    {datas.map((e,i)=>(
        <div key={i} className="bg-white w-50 h-50 flex gap-5 flex-col items-center rounded-2xl p-8 ">
            <p>{e.ProductName}</p>
            <p>{e.Price}</p>
            <button onClick={()=>buynow(i)} className="bg-black text-white rounded p-2">Buy Now</button>


        </div>
    ))}
 </div>
   </>
  )
}

export default Productlist