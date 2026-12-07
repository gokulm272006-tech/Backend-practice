import { useCallback, useEffect, useMemo, useState } from "react"
import ProductShowcace from "./ProductShowcace"


const Fetch = () => {
    const [showdata, setshowdata] = useState([])
    const [cards, setcards] = useState([])
    const [search, setsearch] = useState('')

    const fetchdata = async () => {
        try {
            const res = await fetch('https://dummyjson.com/products')
            const getdata = await res.json()
            const key = Object.keys(getdata).find((e) => Array.isArray(getdata[e]))
            setshowdata(getdata[key])

        } catch (error) {
            console.log('error:', error)
        }
    }
    useEffect(() => {
        fetchdata();
    }, []);

    const addtocards = useCallback((item) => {
        setcards((p) => [...p, item])

    }, []);

    const handleChange = (e) => {
        setsearch(e.target.value)
    }

    const newData = useMemo(() => {
        let copy = [...showdata]

        return copy.filter((e) =>
            e.title.toLowerCase().includes(search.toLowerCase())
        )

    }, [showdata, search])


    return (
        <>
            <input type="text" onChange={handleChange} placeholder="Search...!" />
            {cards.length}
            {cards.map((e, i) => (
                <div key={i}>
                    <h2>{e.title}</h2>
                    <h2>{e.price}</h2>
                </div>
            ))}--
            <div>{newData.map((e) => (
                <ProductShowcace
                    key={e.id}
                    data={e}
                    addtocards={addtocards} />





            ))}</div>

        </>
    )
}

export default Fetch