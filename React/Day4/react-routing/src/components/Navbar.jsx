import { Link } from "react-router-dom";


const Navbar = () => {
  return (
    <>
<div>
    <Link to='/' >Home</Link>
    <Link to='/about' >About</Link>
    <Link to='/Contect' >Contect</Link>
    <Link to='/Service'>Service</Link> 

</div>
   </>
  );
};

export default Navbar