import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" end className="navbar__link">
        About Me
      </NavLink>
      <NavLink to="/work" className="navbar__link">
        My Work
      </NavLink>
      <NavLink to="/contact" className="navbar__link">
        Contact
      </NavLink>
    </nav>
  );
}
