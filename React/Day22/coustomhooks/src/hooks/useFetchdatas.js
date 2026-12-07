import { useEffect, useState } from "react"

const useFetchDatas = (url) => {

    const [saveData, setSaveData] = useState([])

    const fetchData = async () => {

        try {
            const res = await fetch(url)
            const changeData = await res.json()

            console.log('changeData', changeData);
            // const key = res.find(e)=> { Array.isArray(changeData || []) }
             
            console.log('key',key)

setSaveData(changeData)

        } catch (error) {

    console.log(error);


}

    }

useEffect(() => {
    fetchData()
}, [])

//console.log(saveData);


return { saveData }



}

export default useFetchDatas