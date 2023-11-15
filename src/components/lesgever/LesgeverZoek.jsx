import {
  Box,
  SimpleGrid,
  Card,
  CardHeader,
  Heading,
  Image,
  CardBody,
  CardFooter,
  Button,
  Text,
  Input,
  InputGroup,
  InputLeftElement,
  Flex,
  VStack,
} from "@chakra-ui/react";

import { SearchIcon } from "@chakra-ui/icons";

import { Link } from "react-router-dom";

import { useEffect, useState } from "react";
import { useKeyPress } from "react-recipes";

import Filter from "../shared/Filter";

export default function LesgeverZoek({ lesgevers }) {
  const [gefilterdeLesgevers, setGefilterdeLesgevers] = useState(lesgevers);
  const [zoekTerm, setZoekTerm] = useState("");
  const [gekozenTypes, setGekozenTypes] = useState([]);
  const [gekozenDiplomas, setGekozenDiplomas] = useState([]);
  const [gekozenGroepen, setGekozenGroepen] = useState([]);

  const enterKeyPressed = useKeyPress("Enter");

  console.log(gekozenTypes);
  console.log(gekozenDiplomas);
  console.log(gekozenGroepen);
  console.log(gefilterdeLesgevers);

  const handleZoekTerm = (value) => {
    setZoekTerm(value);
    setGefilterdeLesgevers(
      lesgevers.filter((lesgever) =>
        lesgever.lesgever_naam.toLowerCase().includes(zoekTerm.toLowerCase())
      )
    );
  };

  useEffect(() => {
    if (enterKeyPressed) {
      handleZoekTerm(zoekTerm);
    }
    setZoekTerm("");
  }, [enterKeyPressed]);

  const types = [
    "Verantwoordelijke",
    "Vaste Lesgever",
    "Reserve",
    "Lesvrij",
    "Redder",
  ];
  const diplomas = ["Redder", "Initiator", "Leerkracht LO", "Animator", "Geen"];
  const groepen = [
    "Eendjes",
    "Pinguïns",
    "Waterschildpadden",
    "Otters",
    "Walrussen",
    "Orka's",
    "Dolfijnen",
    "Redders",
    "Losse lesgevers",
  ];

  useEffect(() => {
    setGefilterdeLesgevers(handleCheckbox(lesgevers));
  }, [gekozenTypes, gekozenDiplomas, gekozenGroepen, lesgevers]);

  const handleCheckbox = (lesgevers) => {
    return lesgevers.filter((lesgever) => {
      let type =
        gekozenTypes.length === 0 ? true : gekozenTypes.includes(lesgever.type);
      let diploma =
        gekozenDiplomas.length === 0
          ? true
          : gekozenDiplomas.includes(lesgever.diploma);
      let groep =
        gekozenGroepen.length === 0
          ? true
          : gekozenGroepen.includes(lesgever.groep.groep_naam);

      return type && diploma && groep;
    });
  };

  return (
    <Flex>
      <VStack align="start" spacing={4} mr={8}>
        <Filter
          placeholder="Selecteer een type"
          onChange={(checkboxes) => setGekozenTypes(checkboxes)}
          value={gekozenTypes}
          opties={types}
        />
        <Filter
          placeholder="Selecteer een diploma"
          onChange={(checkboxes) => setGekozenDiplomas(checkboxes)}
          value={gekozenDiplomas}
          opties={diplomas}
        />
        <Filter
          placeholder="Selecteer een groep"
          onChange={(checkboxes) => setGekozenGroepen(checkboxes)}
          value={gekozenGroepen}
          opties={groepen}
        />
      </VStack>

      <Box>
        <InputGroup mb={4}>
          <InputLeftElement pointerEvents="none">
            <SearchIcon color="AU.500" />
          </InputLeftElement>
          <Input
            type="text"
            placeholder="Zoek een lesgever"
            value={zoekTerm}
            onChange={(e) => handleZoekTerm(event.target.value)}
          />
        </InputGroup>

        <SimpleGrid
          templateColumns="repeat(auto-fill, minmax(200px, 1fr))"
          spacing={4}
        >
          {gefilterdeLesgevers.map((lesgever) => (
            <Card
              key={lesgever.lesgever_id}
              variant="elevated"
              colorScheme="AU"
              align="center"
            >
              <CardHeader>
                <Heading>
                  <Image
                    objectFit="cover"
                    src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80"
                    alt="Chakra UI"
                    borderRadius="lg"
                  />
                </Heading>
              </CardHeader>
              <CardBody>
                <Text as="u">{lesgever.lesgever_naam}</Text>
              </CardBody>
              <CardFooter>
                <Button colorScheme="AU">
                  <Link
                    to={{
                      pathname: `/lesgevers/${lesgever.lesgever_id}`,
                    }}
                  >
                    Geef de details weer!
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </SimpleGrid>
      </Box>
    </Flex>
  );
}
