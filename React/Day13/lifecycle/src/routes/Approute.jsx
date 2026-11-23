import { Route, Routes } from "react-router-dom"
import Navbar from "../components/Navbar"
import Timer from "../components/Timer"
import Localstore from "../components/Localstore"
import Count from "../components/Count"


const Approute = () => {
  return (
   <>
    <Navbar/>
<Routes>
    <Route path='/' element={<Timer/>}/>
    <Route path='/local' element={<Localstore/>}/>
    <Route path='/count' element={<Count/>}/>
</Routes>
   </>

  )
}


export default Approute