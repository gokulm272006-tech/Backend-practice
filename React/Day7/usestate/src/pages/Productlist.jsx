import { useNavigate } from "react-router-dom"


const Productlist = () => {

    const datas = [{ Name: "Goku", price: 200 },
    { Name: "Bombastic", price: 700 },
    { Name: "Tommy", price: 2090 },
    { Name: "Blaky", price: 800 },
    { Name: "Brownny", price: 500 }
    ]
    const navigate = useNavigate()
    const Buynow=(id)=> {
        navigate(`/Singleproduct/${id}`)
    }
    return (
        <>
            <div className="bg-red-800 h-180 flex  justify-evenly  p-10 items-center ">
                
                    {datas.map((e,i) => (
                        <div key={i} className="bg-white w-50 h-50 flex gap-5 flex-col justify-evenly items-center rounded-2xl p-8  ">
                            <h2>{e.Name}</h2>
                            <p>{e.price}</p>
                            <button onClick={() => Buynow(i)} className="bg-black text-white rounded p-1 ">Buy now</button>
                        </div>
                        
                    ))}
                

            </div>
        </>
    )
}

export default Productlist