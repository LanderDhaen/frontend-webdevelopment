import { Button } from "@chakra-ui/react";
import { Link } from "react-router-dom";

export default function AnimatedButton({ to, children }) {
  return (
    <Button
      as={Link}
      to={to}
      variant="ghost"
      borderRadius="10em"
      fontSize="15px"
      padding="1em 2em"
      cursor="pointer"
      transition="all 0.3s ease-in-out"
      border="2px solid #08b8a9"
      boxShadow="0 0 0 0 #08b8a9"
      marginInline="3px"
      _hover={{
        transform: "translateY(-4px) translateX(-2px)",
        boxShadow: "2px 5px 0 0 #08b8a9",
        fontWeight: "bolder",
      }}
      _active={{
        transform: "translateY(2px) translateX(1px)",
        boxShadow: "0 0 0 0 #08b8a9",
      }}
    >
      {children}
    </Button>
  );
}
