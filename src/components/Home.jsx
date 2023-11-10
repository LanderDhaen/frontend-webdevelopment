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
    <Center h="100vh">
      <Box p="4" textAlign="center">
        <Heading as="h1" fontSize="2xl" mb="4">
          Welkom op het lesgeverplatform van Aqua United
        </Heading>
        <Divider mb="4" borderColor="#08b8a9" borderWidth="2px" />
        <Tabs variant="soft-rounded" colorScheme="green" index={-1}>
          <TabList>
            <Tab _hover={{ color: "#08b8a9", borderColor: "#08b8a9" }}>
              <Link to="/over">Over</Link>
            </Tab>
            <Tab _hover={{ color: "#08b8a9", borderColor: "#08b8a9" }}>
              <Link to="/lesgevers">Lesgevers</Link>
            </Tab>
            <Tab _hover={{ color: "#08b8a9", borderColor: "#08b8a9" }}>
              <Link to="/groepen">Groepen</Link>
            </Tab>
            <Tab _hover={{ color: "#08b8a9", borderColor: "#08b8a9" }}>
              <Link to="/lesvoorbereidingen">Lesvoorbereidingen</Link>
            </Tab>
            <Tab _hover={{ color: "#08b8a9", borderColor: "#08b8a9" }}>
              My Account
            </Tab>
          </TabList>
        </Tabs>
      </Box>
    </Center>
  );
}
