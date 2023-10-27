import { useState } from "react";
import { NavLink } from "react-router-dom";
import MenuButton from "./MenuButton";

export default function Sidebar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={`sidebar ${menuOpen ? "open" : ""}`}>
      <MenuButton onToggle={setMenuOpen} />
      <div className="sidebar-opties">
        {menuOpen && (
          <ul className="menu-links">
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/over">Over ons</NavLink>
            </li>
            <li>
              <NavLink to="/lesgevers">Lesgevers</NavLink>
            </li>
            <li>
              <NavLink to="/groepen">Groepen</NavLink>
            </li>
          </ul>
        )}
      </div>
    </div>
  );
}
