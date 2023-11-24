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
import logo from "../../assets/images/Logo.png";
import GroepAvatar from "../shared/GroepAvatar";

export default function LesgeverFilter({ lesgevers }) {
  const [gefilterdeLesgevers, setGefilterdeLesgevers] = useState(lesgevers);
  const [zoekTerm, setZoekTerm] = useState("");
  const [gekozenTypes, setGekozenTypes] = useState([]);
  const [gekozenDiplomas, setGekozenDiplomas] = useState([]);
  const [gekozenGroepen, setGekozenGroepen] = useState([]);

  const enterKeyPressed = useKeyPress("Enter");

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
    "Lesvrij",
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
    <Box width="100%">
      <Flex>
        <VStack align="start" spacing={4} mr={8}>
          <Filter
            placeholder="Selecteer een type"
            onChange={(checkboxes) => setGekozenTypes(checkboxes)}
            value={gekozenTypes}
            opties={types}
            color="AU.500"
          />
          <Filter
            placeholder="Selecteer een diploma"
            onChange={(checkboxes) => setGekozenDiplomas(checkboxes)}
            value={gekozenDiplomas}
            opties={diplomas}
            color="AU.500"
          />
          <Filter
            placeholder="Selecteer een groep"
            onChange={(checkboxes) => setGekozenGroepen(checkboxes)}
            value={gekozenGroepen}
            opties={groepen}
            color="AU.500"
          />
        </VStack>

        <Box width="100%" mr={5}>
          <InputGroup mb={4}>
            <InputLeftElement pointerEvents="none">
              <SearchIcon color="AU.500" />
            </InputLeftElement>
            <Input
              type="text"
              placeholder="Zoek een lesgever"
              value={zoekTerm}
              onChange={(e) => handleZoekTerm(e.target.value)}
            />
          </InputGroup>
          <SimpleGrid
            templateColumns="repeat(auto-fill, minmax(300px, 1fr))"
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
                      src={logo}
                      alt="Chakra UI"
                      borderRadius="lg"
                    />
                  </Heading>
                </CardHeader>
                <CardBody>
                  <Box display="flex" alignItems="center">
                    <GroepAvatar id={lesgever.groep.groep_id} />
                    {lesgever.lesgever_naam}
                  </Box>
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
    </Box>
  );
}
