import { Button, ButtonGroup, Box } from "@chakra-ui/react";
import { Link } from "react-router-dom";

export default function LesgeverTabs({ index }) {
  return (
    <Box textAlign="center" mb="4">
      <ButtonGroup spacing={0}>
        <Button
          as={Link}
          to="/lesgevers/lijst"
          borderBottom="2px"
          borderColor={index === 0 ? "AU.500" : "transparent"}
          _hover={{ bg: "white" }}
          borderRadius="none"
          bg="white"
        >
          Geef alle lesgevers weer
        </Button>
        <Button
          as={Link}
          to="/lesgevers/toevoegen"
          borderBottom="2px"
          borderColor={index === 1 ? "AU.500" : "transparent"}
          _hover={{ bg: "white" }}
          borderRadius="none"
          bg="white"
        >
          Voeg een lesgever toe
        </Button>
        <Button
          as={Link}
          to="/lesgevers/zoeken"
          borderBottom="2px"
          borderColor={index === 2 ? "AU.500" : "transparent"}
          _hover={{ bg: "white" }}
          borderRadius="none"
          bg="white"
        >
          Zoek een lesgever
        </Button>
      </ButtonGroup>
    </Box>
  );
}
