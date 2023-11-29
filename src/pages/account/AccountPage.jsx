import useSWR from "swr";
import { getByID } from "../../api";
import Account from "../../components/account/Account";
import AsyncData from "../../components/AsyncData";
import Broodkruimels from "../../components/shared/Broodkruimels";
import { Flex, Center } from "@chakra-ui/react";

export default function AccountPage() {
  const id = localStorage.getItem("lesgever_id");

  const {
    data: lesgever,
    error: error,
    isLoading: isLoading,
  } = useSWR(id ? ["lesgevers", id] : null, getByID);

  const broodkruimels = lesgever
    ? [{ link: "/mymu", label: "Mijn Account" }]
    : [];

  return (
    <Flex flex="1" flexDirection="column">
      <AsyncData loading={isLoading} error={error} data={lesgever}>
        <Broodkruimels broodkruimels={broodkruimels} />
        <Center flex="1">{lesgever && <Account lesgever={lesgever} />}</Center>
      </AsyncData>
    </Flex>
  );
}
