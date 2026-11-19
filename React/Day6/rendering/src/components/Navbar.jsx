import { Link } from "react-router-dom"


const Navbar = () => {
  return (
    <>
    <div className="bg-red-400 flex justify-between p-3">
        <div>
            logo
        </div>
        <div className="flex gap-15">
            <Link to='/'>Arr</Link>
            <Link to='/obj'>Obj</Link>
            <Link to='/aob'>Aob</Link>
            <Link to='/Productlist'>Productlist</Link>
            <Link to='/StudentProfile'>StudentProfile</Link>
            <Link to='/Employee'>Employee</Link>
        </div>
    </div>
    </>
  )
}

export default Navbar