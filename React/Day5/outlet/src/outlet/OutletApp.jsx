import Navbar from "../components/Navbar"
import { Outlet } from "react-router-dom"


const OutletApp = () => {
  return (
   <>
   <Navbar/>
   <Outlet/>
   </>
  )
}

export default OutletApp