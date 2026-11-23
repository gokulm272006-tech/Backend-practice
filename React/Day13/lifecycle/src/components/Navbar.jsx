import { Link } from "react-router-dom"


const Navbar = () => {
    return (
        <>
            <div className="bg-black text-white p-2 flex justify-between">
                <Link to="/">timer</Link>
                <Link to="/local">localstorage</Link>
                <Link to="/count">count</Link>
            </div>
        </>
    )
}

export default Navbar