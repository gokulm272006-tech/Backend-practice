import { Children } from "react"
import ProductContext from "../context/ProductContext"


const ProductProvider = ({Children}) => {
  return (
    <>
    <ProductContext.Provider>
        {Children}
    </ProductContext.Provider>
    </>
  )
}

export default ProductProvider