import { Route,Routes } from "react-router-dom"
import Navbar from "../components/Navbar"
import Home from "../pages/Home"
import Submissions from "../pages/Submissions"
import Tutorial from "../pages/Tutorial"
import Logout from "../pages/Logout"
import MyResult from "../pages/MyResult"
import Settings from "../pages/Settings"


const PageRoute = () => {
  return (
    <>

      <Navbar />

      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/MyResult' element={<MyResult />} />
        <Route path='/Submissions' element={<Submissions />} />
        <Route path='/Tutorial' element={<Tutorial/>} />
        <Route path='/Settings' element={<Settings/>} />
        <Route path='/Logout' element={<Logout />} />
      </Routes>
    </>
  )
}

export default PageRoute