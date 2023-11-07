import {
  Outlet,
  ScrollRestoration,
  useNavigate,
  NavLink,
} from "react-router-dom";

import { HiHome } from "react-icons/hi";
import Sidebar from "./components/shared/Sidebar";

export default function Root() {
  const navigate = useNavigate();

  const handleNaarHome = () => {
    navigate("/", { replace: true });
  };

  return (
    <div>
      <Sidebar />
      <Outlet />
      <br />
      <button onClick={handleNaarHome}>
        <HiHome /> | Ga naar home!
      </button>
      <ScrollRestoration />
    </div>
  );
}
