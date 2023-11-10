import {
  Outlet,
  ScrollRestoration,
  useNavigate,
  NavLink,
} from "react-router-dom";

import { HiHome } from "react-icons/hi";
import Sidebar from "./shared/Sidebar";
import Footer from "./shared/Footer";
import { ChakraProvider } from "@chakra-ui/react";

export default function Root() {
  const navigate = useNavigate();

  const handleNaarHome = () => {
    navigate("/", { replace: true });
  };

  return (
    <ChakraProvider>
      <Sidebar />
      <Outlet />
      <br />
      <button onClick={handleNaarHome}>
        <HiHome /> | Ga naar home!
      </button>
      <Footer />
      <ScrollRestoration />
    </ChakraProvider>
  );
}
