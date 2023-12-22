import AnimatedButton from "../components/shared/AnimatedButton";
import { Box, Heading, Tabs, TabList, Center, Divider } from "@chakra-ui/react";
import { useAuth } from "../contexts/Auth.context";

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
            <AnimatedButton to="/lesgevers">Lesgevers</AnimatedButton>
            <AnimatedButton to="/groepen">Groepen</AnimatedButton>
            <AnimatedButton to="/lesvoorbereidingen">
              Lesvoorbereidingen
            </AnimatedButton>
            <AnimatedButton to="/lesgeverschemas">
              Lesgeverschemas
            </AnimatedButton>
          </TabList>
        </Tabs>
      </Box>
    </Center>
  );
}
