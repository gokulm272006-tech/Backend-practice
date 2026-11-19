import { Link } from "react-router-dom"


const Navbar = () => {
  return (
    <>
    <div className="bg-black text-white p-2 flex gap-15 ">
        <Link to="/">array</Link>
        <Link to="/obj">object</Link>
        <Link to="/aob">array of object</Link>
        <Link to="/null">Nullish</Link>
         <Link to="/Boolean">Boolean</Link>
    </div>
    </>
  )
}

export default Navbar