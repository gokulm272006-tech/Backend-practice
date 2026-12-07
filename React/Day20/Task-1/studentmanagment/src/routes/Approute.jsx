import { Route, Routes } from "react-router-dom"
import Form from "../pages/Form"


const Approute = () => {
  return (
   <>
   <div>
    <Routes>
        <Route path='/' element={<Form/>}/>
    </Routes>
   </div>
   </>
  )
}

export default Approute