import { Routes,Route } from "react-router-dom"
import Navbar from "../components/Navbar"
import Home from "../pages/Home"
import About from "../pages/About"
import Contect from "../pages/Contect"
import Service from "../pages/Service"

const AppRoute = () => {
  return (
   <>
   <Navbar/> 
   <Routes>
    <Route path="/" Element={<Home/>}/>
    <Route path="/About" Element={<About/>}/>
    <Route path="/Contact" Element={<Contect/>}/>
    <Route path="/Service" Element={<Service/>}/>

   </Routes>
   </>
  )
}

export default AppRoute