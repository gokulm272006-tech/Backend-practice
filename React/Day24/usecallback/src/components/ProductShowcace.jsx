import React from "react"

const ProductShowcace = ({ data, addtocards }) => {
    return (
        <>
            <div>
                <h2>{data.title}</h2>
                <h2>{data.price}</h2>

            </div>
            <button onClick={()=>addtocards(data)}>Add to cards</button>

        </>
    )
}

export default React.memo(ProductShowcace)