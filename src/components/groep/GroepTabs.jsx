import { Button, ButtonGroup, Box } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import dierenMap from "../shared/DierenMap";

export default function GroepTabs({ index, id, naam }) {
  const dier = dierenMap[parseInt(id)] || dierenMap[8];

  return (
    <Box textAlign="center" mb="4">
      <ButtonGroup spacing={0}>
        <Button
          as={Link}
          to={`/groepen/${id}`}
          borderBottom="2px"
          borderColor={index === 0 ? dier.color : "transparent"}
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
          borderColor={index === 1 ? dier.color : "transparent"}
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
          borderColor={index === 2 ? dier.color : "transparent"}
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
