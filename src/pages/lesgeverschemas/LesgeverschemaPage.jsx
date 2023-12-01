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

export default function LesgeverschemaPage() {
  const {
    data: lesgeverschemas = [],
    isLoading,
    error,
  } = useSWR("lesgeverschemas", getAll);

  const broodkruimels = [{ link: "lesgeverschemas", label: "Lesgeverschemas" }];

  return (
    <Flex flex="1" flexDirection="column">
      <AsyncData loading={isLoading} error={error}>
        <Broodkruimels broodkruimels={broodkruimels} />
        <Center flex="1">
          <Box p="4" textAlign="center">
            <Heading as="h1" fontSize="2xl" mb="4">
              Lesgeverschema's van Aqua United
            </Heading>
            <Divider mb="4" borderColor="AU.500" borderBottomWidth={2} />
            <Tabs variant="soft-rounded" colorScheme="AU" index={-1}>
              <TabList>
                {lesgeverschemas.map((schema) => (
                  <AnimatedButton
                    key={schema.les_id}
                    to={`/lesgeverschemas/${schema.les_id}`}
                  >
                    Les {schema.les_id}
                  </AnimatedButton>
                ))}
                <AnimatedButton to={`/lesgeverschemas/aanmaken`}>
                  Maak een lesgeverschema
                </AnimatedButton>
              </TabList>
            </Tabs>
          </Box>
        </Center>
      </AsyncData>
    </Flex>
  );
}
