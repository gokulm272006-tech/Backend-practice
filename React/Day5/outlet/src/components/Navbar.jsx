import { Link } from "react-router-dom"


const Navbar = () => {
  return (
    <>
    <div className="bg-red-500 flex justify-between ">
        <div className="mx-20">
            Logo
        </div>
        <div className="flex gap-10 mx-10">
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/Contact'>Contact</Link>
        <Link to='/login'>Login</Link>
        <Link to='/register'>Register</Link>
    </div>
    </div>
    </>
  )
}

export default Navbar