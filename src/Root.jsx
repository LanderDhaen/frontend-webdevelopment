import {
  Outlet,
  ScrollRestoration,
  useNavigate,
  NavLink,
} from "react-router-dom";
import Sidebar from "./components/Sidebar/Sidebar"; // Import the Sidebar component

export default function Root() {
  const navigate = useNavigate();

  const handleNaarHome = () => {
    navigate("/", { replace: true });
  };

  return (
    <div>
      <Sidebar />
      <Outlet />
      <button onClick={handleNaarHome}>Ga naar home!</button>
      <ScrollRestoration />
    </div>
  );
}
