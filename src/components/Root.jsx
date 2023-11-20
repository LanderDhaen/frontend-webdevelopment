import {
  Outlet,
  ScrollRestoration,
  useNavigate,
  NavLink,
} from "react-router-dom";

import { HiHome } from "react-icons/hi";
import Sidebar from "./shared/Sidebar";
import Footer from "./shared/Footer";
import { ChakraProvider, Divider } from "@chakra-ui/react";
import { Button } from "@chakra-ui/react";
import { extendTheme } from "@chakra-ui/react";

export default function Root() {
  const navigate = useNavigate();

  const handleNaarHome = () => {
    navigate("/", { replace: true });
  };

  const theme = extendTheme({
    colors: {
      AU: {
        100: "#f5f5f5",
        500: "#08b8a9",
      },
      black: "#000000",
    },
  });

  return (
    <ChakraProvider theme={theme}>
      <Sidebar />
      <Outlet />
      <Divider variant="unstyled" />
      <Button onClick={handleNaarHome} leftIcon={<HiHome />}>
        Naar home
      </Button>
      <Divider variant="unstyled" />
      <Footer />
      <ScrollRestoration />
    </ChakraProvider>
  );
}
