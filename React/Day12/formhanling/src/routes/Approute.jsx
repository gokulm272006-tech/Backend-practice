import { Route, Routes } from "react-router-dom"
import Navbar from "../componenets/Navbar"
import Validation from "../pages/Validation"


const Approute = () => {
  return (
<>
<div>
<Navbar/>

<Routes>
    <Route path='/' element={<Validation/>}/>
</Routes>

</div>
</>
  )
}

export default Approute