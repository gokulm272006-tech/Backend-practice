import { Route, Routes } from "react-router-dom"
import Navbar from "../components/Navbar"
import Aob from "../pages/Aob"
import Arr from "../pages/Arr"
import Obj from "../pages/Obj"
import Productlist from "../pages/Productlist"
import SingleProduct from "../pages/SingleProduct"
import StudentProfile from "../pages/StudentProfile"
import Employee from "../pages/Employee"



const Approute = () => {
  return (
  <>
  <Navbar/>

  <div>
    <Routes>
        <Route path='/' element={<Arr/>}/>
        <Route path='/obj' element={<Obj/>}/>
        <Route path='/aob' element={<Aob/>}/>
         <Route path='/Productlist' element={<Productlist/>}/>
         <Route path='/SingleProduct/:id' element={<SingleProduct/>}/>
         <Route path='/StudentProfile' element={<StudentProfile/>}/>
         <Route path='/Employee' element={<Employee/>}/>
    </Routes>
  </div>
  </>
  )
}

export default Approute