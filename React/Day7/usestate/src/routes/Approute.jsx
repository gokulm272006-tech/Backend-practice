import { Route, Routes } from "react-router-dom"
import Productlist from "../pages/Productlist"
import Navbar from "../components/Navbar"
import Singleproduct from "../pages/Singleproduct"


const Approute = () => {
  return (
   <>
   <Navbar/>

   <Routes>
    <Route path="/" element={<Productlist/>}/>
    <Route path="/Singleproduct/:id" element={<Singleproduct/>}/>
   </Routes>
   </>
  )
}

export default Approute