import { Link } from "react-router-dom"


const Navbar = () => {
  return (
    <>
    <div className="bg-blue-900 text-white p-2">
        <Link to='/'>Todo</Link>
    </div>
    </>
  )
}

export default Navbar