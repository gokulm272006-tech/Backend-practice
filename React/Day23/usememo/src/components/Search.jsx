import React, { useEffect, useState } from 'react'

const Search = () => {
    const [showdata, setshowdata] = useState([])

    const fetchdata = async () => {
        try {
            const res = await fetch('https://dummyjson.com/products?limit=5')
            const getdata = await res.json()
            setshowdata(getdata.products)

        } catch (error) {
            console.log('error:', error)
        }

    }
    
   

 useEffect(() => {
        fetchdata()
    }, [])


    return (
        <>
            <div>
                {showdata.map((e) => (
                    <div key={e.id}>
                        <h2>{e.title}</h2>
                        <h2>{e.price}</h2>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Search