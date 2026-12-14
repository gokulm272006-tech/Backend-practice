import React, { useMemo } from "react"


const Search = ({data}) => {
    // console.log(data.title)


  return (
    <>
    <div>
        
        
        <h2>{data.title}</h2>
        <h2>{data.price}</h2>
        <button></button>
    </div>
    </>
  )
}
    


export default React.memo (Search)