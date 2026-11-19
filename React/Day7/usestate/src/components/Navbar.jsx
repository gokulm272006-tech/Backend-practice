import { Link } from "react-router-dom"


const Navbar = () => {
  return (
   <>
   <div className="bg-black text-white flex justify-between p-3 ">

    <div className="mx-5">Logo</div>
    <div className="flex gap-15 mx-3">
    <Link to='/'>Productlist</Link>
    
   </div>
   </div>
   </>
  )
}

export default Navbar