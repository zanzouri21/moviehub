import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Login from './Login';
import { Link, NavLink } from 'react-router-dom';
import { FaUserCircle } from "react-icons/fa";



function Navbarr() {
  return (
    <div>

  <div className="nav">

      <h2>MovieHub</h2>
<div style={{display:"flex", width:"250px", justifyContent:"space-between"}}>

  <NavLink to="/">Home</NavLink>

  <div className="dropdown">
    <NavLink to="/movies">Movies</NavLink>
    <div className="dropdown-content">
      <NavLink to="/movies/action">Action</NavLink>
      <NavLink to="/movies/comedie">Comedie</NavLink>
      <NavLink to="/movies/horror">Horror</NavLink>
    </div>
  </div>

  <div className="dropdown">
    <NavLink to="/series">Series</NavLink>

    <div className="dropdown-content">
      <NavLink to="/series/action">Action</NavLink>
      <NavLink to="/series/comedie">Comedie</NavLink>
      <NavLink to="/series/horror">Horror</NavLink>
    </div>
  </div>

</div>

                        
      <div className="butt">
                  <NavLink to="/account" className="account-icon">
    <FaUserCircle size={28} />
  </NavLink>
        <Login />
        

      </div>

    </div>


    </div>
  )
}

export default Navbarr