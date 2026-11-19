import { Route, Routes } from "react-router-dom"
import Navbar from "../components/Navbar"
import Todo from "../pages/Todo"


const Approutes = () => {
  return (
    <>
    <Navbar/>

    <Routes>
        <Route path='/' element={<Todo/>}/>
    </Routes>
    </>
  )
}

export default Approutes