import { Link } from "react-router-dom";
import {
  Box,
  Heading,
  Tabs,
  TabList,
  Tab,
  Center,
  Divider,
} from "@chakra-ui/react";

export default function Home() {
  return (
    <Center flex="1" style={{ marginTop: "-30px" }}>
      <Box p="4" textAlign="center">
        <Heading as="h1" fontSize="2xl" mb="4">
          Welkom op het lesgeverplatform van Aqua United
        </Heading>
        <Divider mb="4" borderColor="AU.500" borderBottomWidth={2} />
        <Tabs variant="soft-rounded" colorScheme="AU" index={-1}>
          <TabList>
            <hometab>
              <Link to="/over">Over</Link>
            </hometab>
            <hometab>
              <Link to="/lesgevers">Lesgevers</Link>
            </hometab>
            <hometab>
              <Link to="/groepen">Groepen</Link>
            </hometab>
            <hometab>
              <Link to="/lesvoorbereidingen">Lesvoorbereidingen</Link>
            </hometab>
            <hometab>
              <Link to="/lesgeverschemas">Lesgeverschemas</Link>
            </hometab>
          </TabList>
        </Tabs>
      </Box>
    </Center>
  );
}
