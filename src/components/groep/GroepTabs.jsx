import { Button, ButtonGroup, Box } from "@chakra-ui/react";
import { Link } from "react-router-dom";

export default function GroepTabs({ index, id, naam }) {
  return (
    <Box textAlign="center" mb="4">
      <ButtonGroup spacing={0}>
        <Button
          as={Link}
          to={`/groepen/${id}`}
          borderBottom="2px"
          borderColor={index === 0 ? "AU.500" : "transparent"}
          _hover={{ bg: "white" }}
          borderRadius="none"
          bg="white"
        >
          Informatie van de {naam}
        </Button>
        <Button
          as={Link}
          to={`/groepen/${id}/lesgevers`}
          borderBottom="2px"
          borderColor={index === 1 ? "AU.500" : "transparent"}
          _hover={{ bg: "white" }}
          borderRadius="none"
          bg="white"
        >
          Lesgevers van de {naam}
        </Button>
        <Button
          as={Link}
          to={`/groepen/${id}/lesvoorbereidingen`}
          borderBottom="2px"
          borderColor={index === 2 ? "AU.500" : "transparent"}
          _hover={{ bg: "white" }}
          borderRadius="none"
          bg="white"
        >
          Lesvoorbereidingen van de {naam}
        </Button>
      </ButtonGroup>
    </Box>
  );
}
