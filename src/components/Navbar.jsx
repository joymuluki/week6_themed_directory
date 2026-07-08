import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";
import { NavLink } from "react-router-dom";

function Navbar() {
  const { theme } = useContext(ThemeContext);
  return (
    <nav 
      style={{
    backgroundColor: theme === "light" ? "#f4f4f4" : "#333",
    padding: "15px",
  }}>
      <NavLink to="/"
      style={{ color: theme === "light" ? "black" : "white", marginRight: "15px" }}
      >Home</NavLink>
      <NavLink to="/about"
       style={{ color: theme === "light" ? "black" : "white" }}
       >About</NavLink>
    </nav>
  );
}

export default Navbar;