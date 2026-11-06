
import { Route, Routes } from 'react-router-dom'

import About from '../pages/About'
import Home from '../pages/Home'
import Contact from '../pages/Contact'
import Login from '../pages/Login'
import Register from '../pages/Register'
import OutletApp from '../outlet/OutletApp'

const AppRoute = () => {
  return (
    <>
    
    <div>
        <Routes>


            
          <Route element={<OutletApp/>}>
              <Route path='/' element={<Home/>}/>
              <Route path='/about' element={<About/>}/>
              <Route path='/contact' element={<Contact/>}/>
          </Route>



              <Route path='/Login' element={<Login/>}/>
              <Route path='/Register' element={<Register/>}/>
        </Routes>
    </div>
    </>
  )
}

export default AppRoute