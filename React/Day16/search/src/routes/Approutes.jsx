import { Route, Routes } from "react-router-dom"
import Navbar from "../component/Navbar"
import Search from "../component/Search"
import FetchProducts from "../component/FetchProducts"


const Approutes = () => {
  return (
    <>
    <Navbar/>
    <Search/>
    {/* <Routes>
        <Route  path='/' element={<FetchProducts/>}/>
    </Routes> */}
    </>
  )
}

export default Approutes