import { useState } from "react"


const Productlist = () => {

    const [productlist, setproductlist] = useState([
        { id: 1, name: "Laptop", price: 50000 },
        { id: 2, name: "Mouse", price: 500 },
        { id: 3, name: "Keyboard", price: 1500 },
        { id: 4, name: "Monitor", price: 12000 },
        { id: 5, name: "Headphone", price: 2000 }
    ])

    const sum = productlist.reduce((a,c)=>a+c.price,0)
     
    const filterData =productlist.filter((e)=> e.price > 2000 )
    return (
        <>
   
        <div>Total Price:{sum}</div>
        <div>Total Products:{productlist.length}</div>
            <div>{filterData.map((e, i) => (
                <div key={i}>
                    <h2 >{e.name}</h2>
                    <h2>{e.price}</h2>
                </div>
            ))}</div>
        </>
    )
}

export default Productlist