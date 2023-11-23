import { Link } from "react-router-dom";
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
              <hometab>
                <Link to="/lesgevers/lijst">Alle lesgevers</Link>
              </hometab>
              <hometab>
                <Link to="/lesgevers/toevoegen">Voeg een lesgever toe</Link>
              </hometab>
              <hometab>
                <Link to="/lesgevers/zoeken">Zoek een lesgever</Link>
              </hometab>
            </TabList>
          </Tabs>
        </Box>
      </Center>
    </Flex>
  );
}
