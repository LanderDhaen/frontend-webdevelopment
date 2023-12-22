import AnimatedButton from "../components/shared/AnimatedButton";
import { Box, Heading, Tabs, TabList, Center, Divider } from "@chakra-ui/react";
import { useAuth } from "../contexts/Auth.context";
import HasRoles from "./HasRoles";

export default function Home() {
  const { isAuthed } = useAuth();

  if (!isAuthed)
    return (
      <Center flex="1" style={{ marginTop: "-30px" }}>
        <Box p="4" textAlign="center">
          <Heading as="h1" fontSize="2xl" mb="4">
            Welkom op het lesgeverplatform van Aqua United
          </Heading>
          <Divider mb="4" borderColor="AU.500" borderBottomWidth={2} />
          <Tabs variant="soft-rounded" colorScheme="AU" index={-1}>
            <AnimatedButton to="/login">Inloggen</AnimatedButton>
          </Tabs>
        </Box>
      </Center>
    );

  return (
    <Center flex="1" style={{ marginTop: "-30px" }}>
      <Box p="4" textAlign="center">
        <Heading as="h1" fontSize="2xl" mb="4">
          Welkom op het lesgeverplatform van Aqua United
        </Heading>
        <Divider mb="4" borderColor="AU.500" borderBottomWidth={2} />
        <Tabs variant="soft-rounded" colorScheme="AU" index={-1}>
          <TabList>
            <AnimatedButton to="/over">Over</AnimatedButton>
            <HasRoles roles={["admin"]}>
              <AnimatedButton to="/lesgevers">Lesgevers</AnimatedButton>
            </HasRoles>
            <HasRoles roles={["admin"]}>
              <AnimatedButton to="/groepen">Groepen</AnimatedButton>
            </HasRoles>
            <AnimatedButton to="/lesvoorbereidingen">
              Lesvoorbereidingen
            </AnimatedButton>
            <HasRoles roles={["admin"]}>
              <AnimatedButton to="/lesgeverschemas">
                Lesgeverschemas
              </AnimatedButton>
            </HasRoles>
          </TabList>
        </Tabs>
      </Box>
    </Center>
  );
}
