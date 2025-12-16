import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? "red" : "black",
    marginRight: "10px",
  });

  return (
    <div>
      <NavLink to="/" style={linkStyle}>
        Home
      </NavLink>
      <NavLink to="/about" style={linkStyle}>
        About
      </NavLink>
      <NavLink to="/characters" style={linkStyle}>
        Characters
      </NavLink>
    </div>
  );
};

export default Navbar;
