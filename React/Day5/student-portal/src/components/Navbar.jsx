import { NavLink } from "react-router-dom"


const Navbar = () => {
  return (
    <>
  <div className="w-40 min-h-screen bg-slate-900 text-white p-5 fixed top-0 left-0">
      <div className="text-2xl font-bold text-center mb-10 text-blue-400">
        Logo
    </div>
    <div className="flex flex-col gap-3" >
        <NavLink className={'mx-0 flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300  isActive ? "bg-blue-600 text-white"     : "text-slate-300 hover:bg-slate-700 hover:text-white'} to='/' >Home</NavLink>
        <NavLink className={'mx-0 flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300'} to='/MyResult'>My Result</NavLink>
        <NavLink className={'mx-0 flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300'} to='/Submissions'>Submissions</NavLink>
        <NavLink className={'mx-0 flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300'} to='/Tutorial'>Tutorial</NavLink>
        <NavLink className={'mx-0 flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300'} to='/Settings'>Settings</NavLink>
        <NavLink className={'mx-0 flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300'} to='/Logout'>Log out</NavLink>
    </div>
  </div>
    </>
  )
}

export default Navbar