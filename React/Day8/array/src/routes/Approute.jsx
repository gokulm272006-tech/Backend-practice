import { Route, Routes } from "react-router-dom"
import Navbar from "../components/Navbar"
import Arr from "../pages/Arr"
import Obj from "../pages/Obj"
import Aob from "../pages/Aob"
import Nullish from "../pages/Nullish"
import Boolean from "../pages/Boolean"


const Approute = () => {
  return (
    <>
    <Navbar/>
    <Routes>
        <Route path='/' element={<Arr/>}/>
        <Route path='/obj' element={<Obj/>}/>
        <Route path='/aob' element={<Aob/>}/>
        <Route path='/null' element={<Nullish/>}/>
        <Route path='/Boolean' element={<Boolean/>}/>
    </Routes>
    </>
  )
}

export default Approute