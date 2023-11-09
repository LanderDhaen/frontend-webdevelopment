import { useState } from "react";
import { HiOutlineUserCircle, HiOutlineChevronDown } from "react-icons/hi";
import { Link, useLocation } from "react-router-dom";

export default function NavBar() {
  const [toonDropdown, setToonDropdown] = useState(false);

  const handleToonDropdown = () => {
    setToonDropdown(!toonDropdown);
  };

  const huidigePagina = useLocation().pathname.split("/").pop();

  return (
    <div className="banner">
      <div className="banner-logo">
        <img src="https://via.placeholder.com/50" alt="Logo" />
      </div>

      <div className="banner-page-name">
        {huidigePagina ? huidigePagina : "Home"}
      </div>

      <div className={`banner-account ${toonDropdown ? "active" : ""}`}>
        <div className="banner-user-info" onClick={handleToonDropdown}>
          <HiOutlineUserCircle className="banner-user-icon" />
          Gebruikersnaam
          <HiOutlineChevronDown className="banner-dropdown-icon" />
        </div>
        <div className="banner-dropdown-options">
          <div>
            <Link to="/lesgevers" onClick={handleToonDropdown}>
              Mijn account
            </Link>
          </div>
          <div>
            <Link to="/lesgevers" onClick={handleToonDropdown}>
              Mijn agenda
            </Link>
          </div>
          <div>
            <hr className="dropdown-divider" />
          </div>
          <div>
            <Link to="/lesgevers" onClick={handleToonDropdown}>
              Uitloggen
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
