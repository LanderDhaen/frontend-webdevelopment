import useSWR from "swr";
import AsyncData from "../../components/AsyncData";
import { getAll } from "../../api";
import Broodkruimels from "../../components/shared/Broodkruimels";
import {
  Flex,
  Box,
  Center,
  Divider,
  Heading,
  Tabs,
  TabList,
} from "@chakra-ui/react";
import AnimatedButton from "../../components/shared/AnimatedButton";

export default function GroepPage() {
  const {
    data: groepen = [],
    groepenIsLoading,
    groepenError,
  } = useSWR("groepen", getAll);

  const broodkruimels = [{ link: "groepen", label: "Groepen" }];

  return (
    <Flex flex="1" flexDirection="column">
      <AsyncData loading={groepenIsLoading} error={groepenError}>
        <Broodkruimels broodkruimels={broodkruimels} />
        <Center flex="1">
          <Box p="4" textAlign="center">
            <Heading as="h1" fontSize="2xl" mb="4">
              Groepen Aqua United
            </Heading>
            <Divider mb="4" borderColor="AU.500" borderBottomWidth={2} />
            <Tabs variant="soft-rounded" colorScheme="AU" index={-1}>
              <TabList>
                {groepen.map((groep) => (
                  <AnimatedButton
                    key={groep.groep_id}
                    to={`/groepen/${groep.groep_id}`}
                  >
                    {groep.groep_naam}
                  </AnimatedButton>
                ))}
              </TabList>
            </Tabs>
          </Box>
        </Center>
      </AsyncData>
    </Flex>
  );
}
