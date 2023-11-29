import {
  Box,
  Button,
  VStack,
  HStack,
  SimpleGrid,
  useColorModeValue,
} from "@chakra-ui/react";
import Aanwezigheid from "./Aanwezigheid";
import Lesgever from "../lesgever/Lesgever";
import { useState, useEffect } from "react";

export default function Account({ lesgever, lessen, schemas, lessenreeksen }) {
  const [gekozenLessenreeks, setGekozenLessenreeks] = useState("");
  const [gefilterdeLessen, setGefilterdeLessen] = useState([]);

  const handleOnClick = (id) => {
    setGekozenLessenreeks(id);
  };

  useEffect(() => {
    setGefilterdeLessen(
      lessen.filter(
        (les) => les.lessenreeks.lessenreeks_id === gekozenLessenreeks
      )
    );
    console.log(gefilterdeLessen);
  }, [gekozenLessenreeks]);

  return (
    <Box>
      <VStack align="center" spacing={4}>
        <Lesgever lesgever={lesgever} />

        <HStack spacing={4}>
          {lessenreeksen.map((lessenreeks) => (
            <Button
              key={lessenreeks.lessenreeks_id}
              onClick={() => handleOnClick(lessenreeks.lessenreeks_id)}
              colorScheme="AU"
              variant={
                gekozenLessenreeks === lessenreeks.lessenreeks_id
                  ? "solid"
                  : "outline"
              }
              isActive={gekozenLessenreeks === lessenreeks.lessenreeks_id}
            >
              {lessenreeks.jaargang} | Lessenreeks {lessenreeks.nummer}
            </Button>
          ))}
        </HStack>

        <SimpleGrid columns={3} spacing={4} mt={4}>
          {gefilterdeLessen.map((les) => (
            <Aanwezigheid key={les.les_id} les={les} schemas={schemas} />
          ))}
        </SimpleGrid>
      </VStack>
    </Box>
  );
}
