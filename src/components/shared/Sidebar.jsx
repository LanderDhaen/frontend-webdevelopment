import { useState } from "react";
import { NavLink, ScrollRestoration } from "react-router-dom";
import { HiBars4 } from "react-icons/hi2";

export default function Sidebar() {
  const [sidebar, setSidebar] = useState(false);

  const toonSidebar = () => {
    setSidebar(!sidebar);
  };

  return (
    <div>
      <button
        data-bs-toggle="offcanvas"
        data-bs-target="#offcanvasWithBothOptions"
        aria-controls="offcanvasWithBothOptions"
        onClick={toonSidebar}
        style={{
          position: "fixed",
          left: 0,
          top: 0,
        }}
      >
        <HiBars4 />
      </button>

      <div
        className={`offcanvas offcanvas-start  ${sidebar ? "show" : ""}`}
        data-bs-scroll="true"
        tabindex="-1"
        id="offcanvasWithBothOptions"
        aria-labelledby="offcanvasWithBothOptionsLabel"
      >
        <div className="offcanvas-header text-center">
          <h5 className="offcanvas-title">Menu</h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
            onClick={toonSidebar}
          ></button>
        </div>
        <div className="offcanvas-body">
          <nav>
            <ul style={{ listStyle: "none" }}>
              <li>
                <NavLink to="/" className="nav-link" onClick={toonSidebar}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/over" className="nav-link" onClick={toonSidebar}>
                  Over ons
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/lesgevers"
                  className="nav-link"
                  onClick={toonSidebar}
                >
                  Lesgevers
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/groepen"
                  className="nav-link"
                  onClick={toonSidebar}
                >
                  Groepen
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/lesvoorbereidingen"
                  className="nav-link"
                  onClick={toonSidebar}
                >
                  Lesvoorbereidingen
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
