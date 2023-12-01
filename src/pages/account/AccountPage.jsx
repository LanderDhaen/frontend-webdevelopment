import useSWR from "swr";
import { getByID, getAllBasedOnID, getAll } from "../../api";
import Account from "../../components/account/Account";
import AsyncData from "../../components/AsyncData";
import Broodkruimels from "../../components/shared/Broodkruimels";
import { Flex, Center } from "@chakra-ui/react";
import { useAuth } from "../../contexts/Auth.context";

export default function AccountPage() {
  const { id } = useAuth();

  const {
    data: lesgever,
    error: error,
    isLoading: isLoading,
  } = useSWR(id ? ["lesgevers", id] : null, getByID);

  const {
    data: lessen = [],
    error: errorLessen,
    isLoading: isLoadingLessen,
  } = useSWR("lessen", getAll);

  const {
    data: schemas = [],
    error: errorSchemas,
    isLoading: isLoadingSchemas,
  } = useSWR(["lesgevers", id, "lesgeverschemas"], getAllBasedOnID);

  const {
    data: lessenreeksen = [],
    error: errorLessenreeksen,
    isLoading: isLoadingLessenreeksen,
  } = useSWR("lessenreeksen", getAll);

  const broodkruimels = lesgever
    ? [{ link: "/mymu", label: "Mijn Account" }]
    : [];

  return (
    <Flex flex="1" flexDirection="column">
      <AsyncData
        loading={
          isLoading ||
          isLoadingLessen ||
          isLoadingLessenreeksen ||
          isLoadingSchemas
        }
        error={error || errorLessen || errorLessenreeksen || errorSchemas}
        data={lesgever}
      >
        <Broodkruimels broodkruimels={broodkruimels} />
        <Center flex="1">
          {lesgever && (
            <Account
              lesgever={lesgever}
              lessen={lessen}
              schemas={schemas}
              lessenreeksen={lessenreeksen}
            />
          )}
        </Center>
      </AsyncData>
    </Flex>
  );
}
