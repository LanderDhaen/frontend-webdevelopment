import AnimatedButton from "../../components/shared/AnimatedButton";
import {
  Box,
  Heading,
  Tabs,
  TabList,
  Center,
  Divider,
  Flex,
} from "@chakra-ui/react";
import Broodkruimels from "../../components/shared/Broodkruimels";

export default function LesgeverPage() {
  const broodkruimels = [{ link: "lesgevers", label: "Lesgevers" }];

  return (
    <Flex flex="1" flexDirection="column">
      <Broodkruimels broodkruimels={broodkruimels} />
      <Center flex="1">
        <Box p="4" textAlign="center">
          <Heading as="h1" fontSize="2xl" mb="4">
            Lesgevers Aqua United
          </Heading>
          <Divider mb="4" borderColor="AU.500" borderBottomWidth={2} />
          <Tabs variant="soft-rounded" colorScheme="AU" index={-1}>
            <TabList>
              <AnimatedButton to="/lesgevers/lijst">
                Alle lesgevers
              </AnimatedButton>
              <AnimatedButton to="/lesgevers/toevoegen">
                Voeg een lesgever toe
              </AnimatedButton>
              <AnimatedButton to="/lesgevers/zoeken">
                Zoek een lesgever
              </AnimatedButton>
            </TabList>
          </Tabs>
        </Box>
      </Center>
    </Flex>
  );
}
