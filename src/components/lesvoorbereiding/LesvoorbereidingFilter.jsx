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

export default function LesvoorbereidingFilter({ lesvoorbereidingen }) {
  const [gefilterdeLesvoorbereidingen, setGefilterdeLesvoorbereidingen] =
    useState(lesvoorbereidingen);
  const [zoekTerm, setZoekTerm] = useState("");
  const [gekozenLessen, setGekozenLessen] = useState([]);
  const [gekozenGroepen, setGekozenGroepen] = useState([]);

  const enterKeyPressed = useKeyPress("Enter");

  const handleZoekTerm = (value) => {
    setZoekTerm(value);
    setGefilterdeLesvoorbereidingen((lesvoorbereidingen) =>
      lesvoorbereidingen.filter((lesvoorbereiding) =>
        lesvoorbereiding.lesvoorbereiding_naam
          .toLowerCase()
          .includes(zoekTerm.toLowerCase())
      )
    );
  };

  useEffect(() => {
    setGefilterdeLesvoorbereidingen(
      handleCheckbox(lesvoorbereidingen, gekozenLessen, gekozenGroepen)
    );
  }, [gekozenLessen, gekozenGroepen, lesvoorbereidingen]);

  const handleCheckbox = (
    lesvoorbereidingen,
    gekozenLessen,
    gekozenGroepen
  ) => {
    return lesvoorbereidingen.filter((lesvoorbereiding) => {
      let les =
        gekozenLessen.length === 0
          ? true
          : gekozenLessen.includes(lesvoorbereiding.les_id);
      let groep =
        gekozenGroepen.length === 0
          ? true
          : gekozenGroepen.includes(lesvoorbereiding.groep_id);

      return les && groep;
    });
  };

  useEffect(() => {
    if (enterKeyPressed) {
      setGefilterdeLesvoorbereidingen(
        handleCheckbox(lesvoorbereidingen, gekozenLessen, gekozenGroepen)
      );
      setZoekTerm("");
    }
  }, [enterKeyPressed, gekozenLessen, gekozenGroepen, lesvoorbereidingen]);

  const lessen = [
    "Les 1",
    "Les 2",
    "Les 3",
    "Les 4",
    "Les 5",
    "Les 6",
    "Les 7",
    "Les 8",
    "Les 9",
    "Les 10",
    "Les 11",
    "Les 12",
    "Les 13",
    "Les 14",
    "Les 15",
  ];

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

  return (
    <Box width="100%">
      <Flex>
        <VStack align="start" spacing={4} mr={8}>
          <Filter
            placeholder="Selecteer een les"
            onChange={(checkboxes) => setGekozenLessen(checkboxes)}
            value={gekozenLessen}
            opties={lessen}
          />
          <Filter
            placeholder="Selecteer een groep"
            onChange={(checkboxes) => setGekozenGroepen(checkboxes)}
            value={gekozenGroepen}
            opties={groepen}
          />
        </VStack>

        <Box width="100%">
          <InputGroup mb={4}>
            <InputLeftElement pointerEvents="none">
              <SearchIcon color="AU.500" />
            </InputLeftElement>
            <Input
              type="text"
              placeholder="Zoek een lesvoorbereiding op naam"
              value={zoekTerm}
              onChange={(e) => handleZoekTerm(e.target.value)}
            />
          </InputGroup>

          <SimpleGrid
            templateColumns="repeat(auto-fill, minmax(200px, 1fr))"
            spacing={4}
          >
            {gefilterdeLesvoorbereidingen.map((lesvoorbereiding) => (
              <Card
                key={lesvoorbereiding.lesvoorbereiding_id}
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
                  <Text as="u">{lesvoorbereiding.lesvoorbereiding_naam}</Text>
                </CardBody>
                <CardFooter>
                  <Button colorScheme="AU">
                    <Link
                      to={{
                        pathname: `/lesvoorbereidingen/${lesvoorbereiding.lesvoorbereiding_id}`,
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
