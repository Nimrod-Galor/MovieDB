import "../styles/Navbar.css"

function Navbar() {
  return (
    <nav className="navbar wrapper">
        <h1 className="nav-logo">Movie DB</h1>

        <ul className="nav-links">
            <li className="active"><a href="/">Movies</a></li>
            <li><a href="/tv-shows">TV Shows</a></li>
            <li><a href="/actors">Actors</a></li>
            <li><a href="/favorites">Favorites</a></li>
        </ul>
    </nav>
  )
}

export default Navbar