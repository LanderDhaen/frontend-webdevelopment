import useSWR from "swr";
import { getAll } from "../../api";
import Agenda from "../../components/account/Agenda";
import { Box } from "@chakra-ui/react";
import AsyncData from "../../components/AsyncData";
import Broodkruimels from "../../components/shared/Broodkruimels";

export default function AgendaPage() {
  const { data: lessen = [], isLoading, error } = useSWR("lessen", getAll);

  const broodkruimels = [{ link: "agenda", label: "Agenda" }];

  return (
    <Box>
      <AsyncData loading={isLoading} error={error}>
        <Broodkruimels broodkruimels={broodkruimels} />
        <Agenda lessen={lessen} />
      </AsyncData>
    </Box>
  );
}
