import { useState, useCallback } from "react";
import useSWR from "swr";
import AsyncData from "../../components/AsyncData";
import LesgeverForm from "../../components/lesgever/LesgeverForm";
import LesgeverTable from "../../components/lesgever/LesgeverTable";
import LesgeverZoek from "../../components/lesgever/LesgeverZoek";
import Broodkruimels from "../../components/shared/Broodkruimels";
import {
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  TabIndicator,
} from "@chakra-ui/react";

import { getAll } from "../../api";

export default function LesgeverPage() {
  const {
    data: lesgevers = [],
    isLoading,
    error,
  } = useSWR("lesgevers", getAll);

  const saveLesgever = useCallback((l) => {
    const newLesgever = {
      naam: l.naam,
      ...l,
    };
    setLesgevers((lesgevers) => lesgevers.concat(newLesgever));
  }, []);

  return (
    <div>
      <Broodkruimels />
      <div>
        <h1>Lesgevers Aqua United</h1>
        <br />
      </div>
      <Tabs defaultIndex={0} align="center" variant="unstyled" colorScheme="AU">
        <TabList>
          <Tab>Geef alle lesgevers weer</Tab>
          <Tab>Voeg een lesgever toe</Tab>
          <Tab>Zoek een lesgever</Tab>
        </TabList>
        <TabIndicator mt="-1.5px" height="2px" bg="AU.500" borderRadius="1px" />
        <TabPanels>
          <TabPanel>
            <AsyncData loading={isLoading} error={error}>
              <LesgeverTable lesgevers={lesgevers} />
            </AsyncData>
          </TabPanel>
          <TabPanel>
            <LesgeverForm saveLesgever={saveLesgever} />
          </TabPanel>
          <TabPanel>
            <AsyncData loading={isLoading} error={error}>
              <LesgeverZoek lesgevers={lesgevers} />
            </AsyncData>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </div>
  );
}
