import { Outlet, ScrollRestoration } from "react-router-dom";
import Header from "./shared/Header";
import { ChakraProvider, Flex } from "@chakra-ui/react";
import { extendTheme } from "@chakra-ui/react";

export default function Root() {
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
      <Flex flexDirection="column" minHeight="100vh">
        <Header />
        <Outlet />
        <ScrollRestoration />
      </Flex>
    </ChakraProvider>
  );
}
