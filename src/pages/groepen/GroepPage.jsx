import useSWR from "swr";
import AsyncData from "../../components/AsyncData";
import { getAll } from "../../api";
import GroepTabel from "../../components/groep/GroepTabel";
import Broodkruimels from "../../components/shared/Broodkruimels";
import { Box, Center, Divider, Heading, Tabs, TabList } from "@chakra-ui/react";
import { Link } from "react-router-dom";

export default function GroepPage() {
  const {
    data: groepen = [],
    groepenIsLoading,
    groepenError,
  } = useSWR("groepen", getAll);

  const broodkruimels = [{ link: "groepen", label: "Groepen" }];

  return (
    <Box>
      <Broodkruimels broodkruimels={broodkruimels} />
      <Center>
        <Box p="4" textAlign="center">
          <Heading as="h1" fontSize="2xl" mb="4">
            Lesgevers Aqua United
          </Heading>
          <Divider mb="4" borderColor="AU.500" borderBottomWidth={2} />
          <Tabs variant="soft-rounded" colorScheme="AU" index={-1}>
            <TabList>
              {groepen.map((groep) => (
                <hometab key={groep.groep_id}>
                  <Link to={`/groepen/${groep.groep_id}`}>
                    {groep.groep_naam}
                  </Link>
                </hometab>
              ))}
            </TabList>
          </Tabs>
        </Box>
      </Center>
    </Box>
  );
}
