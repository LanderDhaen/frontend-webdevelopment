import React from "react";
import useSWR from "swr";
import { Container, Box, Heading, VStack, Text, Link } from "@chakra-ui/react";
import { getAll } from "../../api";

const GroepenPage = () => {
  const { data: groepen = [], error } = useSWR("groepen", getAll);

  if (error) return <div>Error loading groepen</div>;
  if (!groepen) return <div>Loading...</div>;

  const handleItemClick = (groep_naam) => {
    console.log(`Clicked on ${groep_naam}`);
    // Implement logic for handling the click, e.g., navigating to details page
  };

  return (
    <Container maxW="xl" centerContent>
      <Box p="4" borderWidth="1px" borderRadius="lg" overflow="hidden">
        <Heading as="h1" mb="4">
          Groepen
        </Heading>
        <VStack spacing="4" align="stretch">
          {groepen.map((groep) => (
            <Box
              key={groep.id}
              p="4"
              borderWidth="1px"
              borderRadius="md"
              onClick={() => handleItemClick(groep.groep_naam)}
              _hover={{ bg: "gray.100", cursor: "pointer" }}
            >
              <Heading as="h3" size="md">
                <Link>{groep.groep_naam}</Link>
              </Heading>
              <Text>{groep.description}</Text>
            </Box>
          ))}
        </VStack>
      </Box>
    </Container>
  );
};

export default GroepenPage;
