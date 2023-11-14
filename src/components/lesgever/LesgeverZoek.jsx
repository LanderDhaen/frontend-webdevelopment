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
} from "@chakra-ui/react";

import { SearchIcon } from "@chakra-ui/icons";

import { Link } from "react-router-dom";

import { useEffect, useState } from "react";
import { useKeyPress } from "react-recipes";

export default function LesgeverZoek({ lesgevers }) {
  const [gefilterdeLesgevers, setGefilterdeLesgevers] = useState(lesgevers);
  const [zoekTerm, setZoekTerm] = useState("");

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

  return (
    <Box>
      <InputGroup mb={4}>
        <InputLeftElement pointerEvents="none">
          <SearchIcon color="gray.300" />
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
            colorScheme="teal"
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
              <Button>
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
  );
}
