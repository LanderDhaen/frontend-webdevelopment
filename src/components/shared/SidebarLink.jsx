import { Flex, ListIcon } from "@chakra-ui/react";
import { Link as ChakraLink } from "@chakra-ui/react";
import { Link as ReactLink } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";

export default function SidebarLink({ to, children }) {
  return (
    <Flex align="center">
      <ListIcon as={FaArrowRightLong} color="black" />
      <ChakraLink
        as={ReactLink}
        to={to}
        textDecoration="none"
        _hover={{ color: "AU.500" }}
        textAlign="left"
        display="block"
      >
        {children}
      </ChakraLink>
    </Flex>
  );
}
