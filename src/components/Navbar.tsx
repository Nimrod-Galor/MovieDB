import { NavLink } from "react-router-dom";

import "../styles/Navbar.css"

function Navbar() {
  return (
    <nav className="navbar wrapper">
        <h1 className="nav-logo">Movie DB</h1>

        <ul className="nav-links">
            <li><NavLink to="/">Movies</NavLink></li>
            <li><NavLink to="/tv-shows">TV Shows</NavLink></li>
            <li><NavLink to="/actors">Actors</NavLink></li>
            <li><NavLink to="/favorites">Favorites</NavLink></li>
        </ul>
    </nav>
  )
}

export default Navbar